import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAbTestAdAccountId } from './common';

export async function getAbTestRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const abTestId = (this.getNodeParameter('abTestId', itemIndex, '') as string).trim();
	if (!/^\d+$/.test(abTestId)) {
		throw new NodeOperationError(this.getNode(), 'AB Test ID must contain only digits', {
			itemIndex,
		});
	}
	return {
		method: 'GET',
		url: `/ad_accounts/${getAbTestAdAccountId.call(this, itemIndex)}/ab_tests/${abTestId}`,
	};
}
