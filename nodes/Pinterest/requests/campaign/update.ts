import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getCampaignAdAccountId, parseCampaignArray } from './common';

export async function updateCampaignsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adAccountId = getCampaignAdAccountId.call(this, itemIndex);
	const body = parseCampaignArray.call(this, itemIndex, 'update');
	for (const campaign of body) campaign.ad_account_id = adAccountId;
	return {
		method: 'PATCH',
		url: `/ad_accounts/${adAccountId}/campaigns`,
		body,
	};
}
