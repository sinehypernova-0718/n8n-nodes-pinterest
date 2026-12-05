import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import {
	addAnalyticsOptions,
	getCampaignAdAccountId,
	requiredDate,
	splitRequiredIds,
	validateAnalyticsDateRange,
} from './common';

export async function getCampaignAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const startDate = requiredDate.call(this, itemIndex, 'start_date');
	const endDate = requiredDate.call(this, itemIndex, 'end_date');
	const granularity = this.getNodeParameter('granularity', itemIndex, 'TOTAL') as string;
	validateAnalyticsDateRange.call(this, itemIndex, startDate, endDate, granularity);
	const qs: IDataObject = {
		start_date: startDate,
		end_date: endDate,
		campaign_ids: splitRequiredIds.call(this, itemIndex, 'campaign_ids', 250),
		columns: (this.getNodeParameter('columns', itemIndex, '') as string)
			.split(',')
			.map((value) => value.trim())
			.filter(Boolean)
			.join(','),
		granularity,
	};
	if (!qs.columns) {
		throw new NodeOperationError(this.getNode(), 'Columns are required', { itemIndex });
	}
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	addAnalyticsOptions(this, itemIndex, qs, additional);
	return {
		method: 'GET',
		url: `/ad_accounts/${getCampaignAdAccountId.call(this, itemIndex)}/campaigns/analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}
