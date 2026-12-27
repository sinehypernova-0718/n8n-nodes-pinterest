import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdsAdAccountId, parseAdsJson, splitAdsIds } from './common';

export async function createAdPreviewRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const body = parseAdsJson.call(this, itemIndex, 'Ad preview request') as IDataObject;
	const hasPin = typeof body.pin_id === 'string' && body.pin_id.trim() !== '';
	const hasImage = typeof body.image_url === 'string' && body.image_url.trim() !== '';
	if (hasPin === hasImage) {
		throw new NodeOperationError(this.getNode(), 'Provide either pin_id or image_url and title', {
			itemIndex,
		});
	}
	if (hasImage && (typeof body.title !== 'string' || !body.title.trim())) {
		throw new NodeOperationError(this.getNode(), 'title is required when image_url is provided', {
			itemIndex,
		});
	}
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/ad_previews`,
		body,
	};
}

export async function createAdPreviewRecordsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const body = parseAdsJson.call(
		this,
		itemIndex,
		'Ad preview records body',
		true,
		100,
	) as IDataObject[];
	for (const entry of body) {
		if (entry.expires_at !== undefined) {
			throw new NodeOperationError(
				this.getNode(),
				'expires_at is returned by Pinterest and cannot be set in the request',
				{ itemIndex },
			);
		}
		if (typeof entry.ad_group_id !== 'string' || !/^\d{1,18}$/.test(entry.ad_group_id)) {
			throw new NodeOperationError(
				this.getNode(),
				'Each preview record requires a numeric ad_group_id of up to 18 digits',
				{ itemIndex },
			);
		}
	}
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/campaign_ad_preview`,
		body,
	};
}

export async function getAdPreviewRecordsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs: IDataObject = {
		ad_group_ids: splitAdsIds.call(this, itemIndex, 'ad_group_ids', 250, true),
	};
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/campaign_ad_preview`,
		qs,
		arrayFormat: 'repeat',
	};
}

export async function deleteAdPreviewRecordsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs: IDataObject = {
		ad_group_ids: splitAdsIds.call(this, itemIndex, 'ad_group_ids', 250, true),
	};
	return {
		method: 'DELETE',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/campaign_ad_preview`,
		qs,
		arrayFormat: 'repeat',
	};
}
