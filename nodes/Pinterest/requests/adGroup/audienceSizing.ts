import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdGroupAdAccountId, parseAdGroupJson } from './common';

export async function getAdGroupAudienceSizingRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const body = parseAdGroupJson.call(this, itemIndex, 'Audience sizing request');
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/ad_groups/audience_sizing`,
		body,
	};
}
