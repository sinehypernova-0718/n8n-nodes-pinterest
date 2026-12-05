import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getCampaignAdAccountId, splitRequiredIds } from './common';

export async function listCampaignsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
	bookmark?: string,
): Promise<IHttpRequestOptions> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const pageSize = returnAll ? 250 : (this.getNodeParameter('limit', itemIndex, 50) as number);
	if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 250) {
		throw new NodeOperationError(this.getNode(), 'Limit must be an integer between 1 and 250', {
			itemIndex,
		});
	}
	const qs: IDataObject = { page_size: pageSize };
	if (bookmark) qs.bookmark = bookmark;
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	if (additional.order) qs.order = additional.order;
	if (typeof additional.campaign_ids === 'string' && additional.campaign_ids.trim()) {
		qs.campaign_ids = splitRequiredIds.call(this, itemIndex, 'campaign_ids', 250);
	}
	if (Array.isArray(additional.entity_statuses) && additional.entity_statuses.length) {
		qs.entity_statuses = additional.entity_statuses;
	}
	return {
		method: 'GET',
		url: `/ad_accounts/${getCampaignAdAccountId.call(this, itemIndex)}/campaigns`,
		qs,
		arrayFormat: 'repeat',
	};
}
