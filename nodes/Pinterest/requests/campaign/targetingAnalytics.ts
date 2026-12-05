import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import {
	addAnalyticsOptions,
	getCampaignAdAccountId,
	requiredDate,
	splitRequiredIds,
	validateAnalyticsDateRange,
} from './common';

// Targeting type breakdown values observable in Pinterest's official API response samples for
// GET /ad_accounts/{ad_account_id}/campaigns/targeting_analytics.
// AGE_BUCKET_AND_GENDER and CREATIVE_ENHANCEMENTS are marked BETA in the official docs and may
// not be available to all apps.
export const CAMPAIGN_TARGETING_TYPES = [
	'KEYWORD',
	'APPTYPE',
	'GENDER',
	'LOCATION',
	'PLACEMENT',
	'COUNTRY',
	'CREATIVE_ENHANCEMENTS',
	'TARGETED_INTEREST',
	'PINNER_INTEREST',
	'AUDIENCE_INCLUDE',
	'GEO',
	'AGE_BUCKET',
	'REGION',
	'AGE_BUCKET_AND_GENDER',
] as const;

export async function getCampaignTargetingAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const targetingTypes = (this.getNodeParameter('targeting_types', itemIndex, '') as string)
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean);
	if (targetingTypes.length < 1 || targetingTypes.length > 14) {
		throw new NodeOperationError(this.getNode(), 'targeting_types must contain 1 to 14 values', {
			itemIndex,
		});
	}
	const invalidTypes = targetingTypes.filter(
		(type) =>
			!CAMPAIGN_TARGETING_TYPES.includes(type as typeof CAMPAIGN_TARGETING_TYPES[number]),
	);
	if (invalidTypes.length) {
		throw new NodeOperationError(
			this.getNode(),
			`targeting_types contains invalid values: ${invalidTypes.join(', ')}`,
			{ itemIndex },
		);
	}
	const columns = (this.getNodeParameter('columns', itemIndex, '') as string)
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean)
		.join(',');
	if (!columns) {
		throw new NodeOperationError(this.getNode(), 'Columns are required', { itemIndex });
	}
	const startDate = requiredDate.call(this, itemIndex, 'start_date');
	const endDate = requiredDate.call(this, itemIndex, 'end_date');
	const granularity = this.getNodeParameter('granularity', itemIndex, 'TOTAL') as string;
	validateAnalyticsDateRange.call(this, itemIndex, startDate, endDate, granularity);
	const qs: IDataObject = {
		campaign_ids: splitRequiredIds.call(this, itemIndex, 'campaign_ids', 250),
		start_date: startDate,
		end_date: endDate,
		targeting_types: targetingTypes.join(','),
		columns,
		granularity,
	};
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	addAnalyticsOptions(this, itemIndex, qs, additional);

	// attribution_types is only documented for campaign targeting analytics (max 2 values).
	// Pinterest does not publish an explicit enum for attribution_types in the public docs,
	// so it is accepted as free-form comma-separated values.
	const attributionTypesParam = this.getNodeParameter('attribution_types', itemIndex, '') as string;
	const attributionTypes = attributionTypesParam
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean);
	if (attributionTypes.length > 2) {
		throw new NodeOperationError(this.getNode(), 'attribution_types must contain at most 2 values', {
			itemIndex,
		});
	}
	if (attributionTypes.length) {
		qs.attribution_types = attributionTypes.join(',');
	}

	return {
		method: 'GET',
		url: `/ad_accounts/${getCampaignAdAccountId.call(this, itemIndex)}/campaigns/targeting_analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}
