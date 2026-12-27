import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdGroupAdAccountId, getAdGroupId } from './common';

export async function getAdGroupRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/ad_groups/${getAdGroupId.call(this, itemIndex)}`,
	};
}
