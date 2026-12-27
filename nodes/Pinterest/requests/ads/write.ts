import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdsAdAccountId, parseAdsJson } from './common';

export async function createAdsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adAccountId = getAdsAdAccountId.call(this, itemIndex);
	const body = parseAdsJson.call(this, itemIndex, 'Ad create body', true) as IDataObject[];
	for (const ad of body) {
		if (
			typeof ad.ad_group_id !== 'string' ||
			!/^(AG)?\d+$/.test(ad.ad_group_id) ||
			typeof ad.pin_id !== 'string' ||
			!/^\d+$/.test(ad.pin_id) ||
			typeof ad.creative_type !== 'string' ||
			!ad.creative_type.trim()
		) {
			throw new NodeOperationError(
				this.getNode(),
				'Each ad create item requires a valid ad_group_id (digits, optional AG prefix), numeric pin_id, and creative_type',
				{ itemIndex },
			);
		}
	}
	return { method: 'POST', url: `/ad_accounts/${adAccountId}/ads`, body };
}

export async function updateAdsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adAccountId = getAdsAdAccountId.call(this, itemIndex);
	const body = parseAdsJson.call(this, itemIndex, 'Ad update body', true) as IDataObject[];
	for (const ad of body) {
		if (typeof ad.id !== 'string' || !/^\d{1,18}$/.test(ad.id)) {
			throw new NodeOperationError(
				this.getNode(),
				'Each ad update item must include a numeric ID of up to 18 digits',
				{ itemIndex },
			);
		}
	}
	return { method: 'PATCH', url: `/ad_accounts/${adAccountId}/ads`, body };
}
