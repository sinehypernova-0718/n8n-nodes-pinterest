import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import {
	addAnalyticsOptions,
	getCampaignAdAccountId,
	requiredDate,
	splitRequiredIds,
	validateAnalyticsDateRange,
} from './common';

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
	return {
		method: 'GET',
		url: `/ad_accounts/${getCampaignAdAccountId.call(this, itemIndex)}/campaigns/targeting_analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}
