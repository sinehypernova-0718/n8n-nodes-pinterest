import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdGroupAdAccountId, parseAdGroupJson } from './common';

export async function updateAdGroupsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adAccountId = getAdGroupAdAccountId.call(this, itemIndex);
	const body = parseAdGroupJson.call(this, itemIndex, 'Ad group update body', true);
	return { method: 'PATCH', url: `/ad_accounts/${adAccountId}/ad_groups`, body };
}
