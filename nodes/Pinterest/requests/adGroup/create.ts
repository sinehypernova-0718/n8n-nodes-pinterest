import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdGroupAdAccountId, parseAdGroupJson } from './common';

export async function createAdGroupsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adAccountId = getAdGroupAdAccountId.call(this, itemIndex);
	const body = parseAdGroupJson.call(this, itemIndex, 'Ad group create body', true);
	return { method: 'POST', url: `/ad_accounts/${adAccountId}/ad_groups`, body };
}
