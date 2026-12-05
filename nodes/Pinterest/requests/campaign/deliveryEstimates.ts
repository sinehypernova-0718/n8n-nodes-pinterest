import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getCampaignAdAccountId, parseCampaignArray } from './common';

export async function getCampaignDeliveryEstimatesRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'POST',
		url: `/ad_accounts/${getCampaignAdAccountId.call(this, itemIndex)}/campaigns/delivery_estimates`,
		body: parseCampaignArray.call(this, itemIndex, 'delivery estimate'),
	};
}
