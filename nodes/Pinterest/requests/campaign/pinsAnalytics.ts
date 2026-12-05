import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import {
	addAnalyticsOptions,
	getCampaignAdAccountId,
	requiredDate,
	splitRequiredIds,
	validateAnalyticsDateRange,
} from './common';

export async function getPinsAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adIdsRaw = this.getNodeParameter('ad_ids', itemIndex, '') as string;
	const campaignIdsRaw = this.getNodeParameter('campaign_ids', itemIndex, '') as string;
	const pinIdsRaw = this.getNodeParameter('pin_ids', itemIndex, '') as string;
	const adIds = adIdsRaw.trim() ? splitRequiredIds.call(this, itemIndex, 'ad_ids', 250) : [];
	const campaignIds = campaignIdsRaw.trim()
		? splitRequiredIds.call(this, itemIndex, 'campaign_ids', 250)
		: [];
	const pinIds = pinIdsRaw.trim() ? splitRequiredIds.call(this, itemIndex, 'pin_ids', 100) : [];
	if (!adIds.length && (!campaignIds.length || !pinIds.length)) {
		throw new NodeOperationError(
			this.getNode(),
			'Provide ad_ids or both campaign_ids and pin_ids',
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
		start_date: startDate,
		end_date: endDate,
		columns,
		granularity,
	};
	if (adIds.length) qs.ad_ids = adIds;
	if (campaignIds.length) qs.campaign_ids = campaignIds;
	if (pinIds.length) qs.pin_ids = pinIds;
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	addAnalyticsOptions(this, itemIndex, qs, additional);
	return {
		method: 'GET',
		url: `/ad_accounts/${getCampaignAdAccountId.call(this, itemIndex)}/ads/analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}
