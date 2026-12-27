import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdGroupAdAccountId, parseAdGroupJson } from './common';

export async function getAdGroupBidFloorsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const body = parseAdGroupJson.call(this, itemIndex, 'Bid floor request');
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/bid_floor`,
		body,
	};
}
