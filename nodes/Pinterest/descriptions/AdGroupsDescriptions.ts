import type { INodeProperties } from 'n8n-workflow';

const show = (operation: string) => ({ resource: ['adGroup'], operation: [operation] });
const allOperations = [
	'list',
	'create',
	'update',
	'get',
	'getAnalytics',
	'getTargetingAnalytics',
	'getAudienceSizing',
	'processDynamicTitlesCsv',
	'getDynamicTitlesDownloadUrl',
	'getDynamicTitlesStatus',
	'getDynamicTitlesUploadUrl',
	'getBidFloors',
	'listByPromotionIds',
];

export const adGroupsFields: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['adGroup'] } },
		options: [
			{
				name: 'Create Ad Groups',
				value: 'create',
				description: 'Create ad groups in a batch',
				action: 'Create ad groups',
			},
			{
				name: 'Get Ad Group',
				value: 'get',
				description: 'Get one ad group',
				action: 'Get an ad group',
			},
			{
				name: 'Get Ad Group Analytics',
				value: 'getAnalytics',
				description: 'Get ad group metrics',
				action: 'Get ad group analytics',
			},
			{
				name: 'Get Audience Sizing',
				value: 'getAudienceSizing',
				description: 'Estimate audience size for targeting criteria',
				action: 'Get audience sizing',
			},
			{
				name: 'Get Bid Floors',
				value: 'getBidFloors',
				description: 'Get bid floors for campaign configuration',
				action: 'Get bid floors',
			},
			{
				name: 'Get Dynamic Titles CSV Download URL',
				value: 'getDynamicTitlesDownloadUrl',
				description: 'Get a presigned CSV download URL',
				action: 'Get dynamic titles CSV download URL',
			},
			{
				name: 'Get Dynamic Titles Status',
				value: 'getDynamicTitlesStatus',
				description: 'Get dynamic titles generation status',
				action: 'Get dynamic titles status',
			},
			{
				name: 'Get Dynamic Titles Upload URL',
				value: 'getDynamicTitlesUploadUrl',
				description: 'Get a presigned CSV upload URL',
				action: 'Get dynamic titles upload URL',
			},
			{
				name: 'Get Targeting Analytics for Ad Groups',
				value: 'getTargetingAnalytics',
				description: 'Break down ad group metrics by targeting type',
				action: 'Get ad group targeting analytics',
			},
			{
				name: 'List Ad Groups',
				value: 'list',
				description: 'List ad groups with bookmark pagination',
				action: 'List ad groups',
			},
			{
				name: 'List Ad Groups by Promotion IDs',
				value: 'listByPromotionIds',
				description: 'List ad groups associated with promotion IDs',
				action: 'List ad groups by promotion ids',
			},
			{
				name: 'Process Dynamic Titles CSV',
				value: 'processDynamicTitlesCsv',
				description: 'Validate and process an uploaded review CSV',
				action: 'Process dynamic titles CSV',
			},
			{
				name: 'Update Ad Groups',
				value: 'update',
				description: 'Update ad groups in a batch',
				action: 'Update ad groups',
			},
		],
		default: 'list',
	},
	{
		displayName: 'Ad Account ID',
		name: 'adAccountId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: { resource: ['adGroup'], operation: allOperations } },
		description: 'Numeric ID of the ad account (up to 18 digits)',
	},
	// ----------------------------------
	//          ad_groups:list
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: show('list') },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: { show: { resource: ['adGroup'], operation: ['list'], returnAll: [false] } },
		description: 'Max number of results to return',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show('list') },
		options: [
			{
				displayName: 'Ad Group IDs',
				name: 'ad_group_ids',
				type: 'string',
				default: '',
				description: 'Comma-separated ad group IDs; do not combine with Campaign IDs',
			},
			{
				displayName: 'Campaign IDs',
				name: 'campaign_ids',
				type: 'string',
				default: '',
				description: 'Comma-separated campaign IDs; do not combine with Ad Group IDs',
			},
			{
				displayName: 'Entity Statuses',
				name: 'entity_statuses',
				type: 'multiOptions',
				options: ['ACTIVE', 'PAUSED', 'ARCHIVED', 'DRAFT', 'DELETED_DRAFT'].map((value) => ({
					name: value,
					value,
				})),
				default: [],
				description: 'Filter by ad group status',
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'options',
				options: ['ASCENDING', 'DESCENDING'].map((value) => ({ name: value, value })),
				default: 'ASCENDING',
				description: 'Sort by ID',
			},
			{
				displayName: 'Translate Interests to Names',
				name: 'translate_interests_to_names',
				type: 'boolean',
				default: false,
				description: 'Whether to return interest names instead of topic IDs',
			},
		],
	},
	// ----------------------------------
	//         ad_groups:create
	// ----------------------------------
	{
		displayName: 'Ad Groups (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default:
			'[\n  {\n    "campaign_id": "",\n    "name": "",\n    "billable_event": "CLICKTHROUGH",\n    "budget_type": "DAILY",\n    "bid_strategy_type": "AUTOMATIC_BID"\n  }\n]',
		required: true,
		displayOptions: { show: show('create') },
		description:
			'Array of 1 to 30 ad group objects. See the Pinterest API v5 create schema for available properties.',
	},
	// ----------------------------------
	//         ad_groups:update
	// ----------------------------------
	{
		displayName: 'Ad Group Updates (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default: '[\n  {\n    "id": "",\n    "status": "PAUSED"\n  }\n]',
		required: true,
		displayOptions: { show: show('update') },
		description: 'Array of 1 to 30 ad group update objects; each item requires a numeric ID',
	},
	// ----------------------------------
	//           ad_groups:get
	// ----------------------------------
	{
		displayName: 'Ad Group ID',
		name: 'adGroupId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('get') },
		description: 'Numeric ad group ID (up to 18 digits)',
	},
	// ----------------------------------
	//      ad_groups:getAnalytics
	// ----------------------------------
	...['getAnalytics', 'getTargetingAnalytics'].flatMap((operation) => [
		{
			displayName: 'Start Date',
			name: 'start_date',
			type: 'string' as const,
			default: '',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Metric report start date (YYYY-MM-DD, UTC)',
		},
		{
			displayName: 'End Date',
			name: 'end_date',
			type: 'string' as const,
			default: '',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Metric report end date (YYYY-MM-DD, UTC)',
		},
		{
			displayName: 'Ad Group IDs',
			name: 'ad_group_ids',
			type: 'string' as const,
			default: '',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Comma-separated ad group IDs (1 to 250)',
		},
		{
			displayName: 'Columns',
			name: 'columns',
			type: 'string' as const,
			default: '',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Comma-separated metric columns',
		},
		{
			displayName: 'Granularity',
			name: 'granularity',
			type: 'options' as const,
			default: 'TOTAL',
			required: true,
			options: ['TOTAL', 'DAY', 'HOUR', 'WEEK', 'MONTH'].map((value) => ({ name: value, value })),
			displayOptions: { show: show(operation) },
			description: 'Time grouping for the metrics',
		},
	]),
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['adGroup'], operation: ['getAnalytics', 'getTargetingAnalytics'] },
		},
		options: [
			...['click_window_days', 'engagement_window_days', 'view_window_days'].map((name) => ({
				displayName: name.replace(/_/g, ' '),
				name,
				type: 'options' as const,
				options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
				default: name === 'view_window_days' ? 1 : 30,
				description: 'Conversion attribution window in days',
			})),
			{
				displayName: 'Conversion Report Time',
				name: 'conversion_report_time',
				type: 'options',
				options: [
					{ name: 'Time of Ad Action', value: 'TIME_OF_AD_ACTION' },
					{ name: 'Time of Conversion', value: 'TIME_OF_CONVERSION' },
				],
				default: 'TIME_OF_AD_ACTION',
				description: 'Date basis for conversion metrics',
			},
			{
				displayName: 'Reporting Timezone',
				name: 'reporting_timezone',
				type: 'options',
				options: [
					{ name: 'Pinterest Time Zone', value: 'PINTEREST_TIME_ZONE' },
					{ name: 'Ad Account Time Zone', value: 'AD_ACCOUNT_TIME_ZONE' },
				],
				default: 'PINTEREST_TIME_ZONE',
				description: 'Timezone used for reporting',
			},
		],
	},
	{
		displayName: 'Aggregate Report Rows',
		name: 'aggregate_report_rows',
		type: 'boolean',
		default: false,
		displayOptions: { show: show('getAnalytics') },
		description: 'Whether to aggregate rows across requested entities (beta)',
	},
	{
		displayName: 'Targeting Options',
		name: 'targetingOptions',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show('getTargetingAnalytics') },
		options: [
			{
				displayName: 'Attribution Types',
				name: 'attribution_types',
				type: 'multiOptions',
				options: [
					{ name: 'Individual', value: 'INDIVIDUAL' },
					{ name: 'Household', value: 'HOUSEHOLD' },
				],
				default: [],
				description: 'Types of attribution for the conversion report (up to 2)',
			},
			{
				displayName: 'Sort Ascending',
				name: 'sort_ascending',
				type: 'boolean',
				default: true,
				description: 'Whether to sort targeting analytics in ascending order',
			},
			{
				displayName: 'Sort Columns',
				name: 'sort_columns',
				type: 'string',
				default: '',
				description: 'Comma-separated columns used to sort targeting analytics results',
			},
		],
	},
	{
		displayName: 'Targeting Types',
		name: 'targeting_types',
		type: 'multiOptions',
		options: [
			'KEYWORD',
			'APPTYPE',
			'GENDER',
			'LOCATION',
			'PLACEMENT',
			'COUNTRY',
			'TARGETED_INTEREST',
			'PINNER_INTEREST',
			'AUDIENCE_INCLUDE',
			'GEO',
			'AGE_BUCKET',
			'REGION',
			'AGE_BUCKET_AND_GENDER',
			'CREATIVE_ENHANCEMENTS',
		].map((value) => ({ name: value, value })),
		default: [],
		required: true,
		displayOptions: { show: show('getTargetingAnalytics') },
		description:
			'Targeting breakdown types; AGE_BUCKET_AND_GENDER and CREATIVE_ENHANCEMENTS are beta',
	},
	// ----------------------------------
	//   ad_groups:getAudienceSizing
	// ----------------------------------
	{
		displayName: 'Audience Sizing Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default: '{\n  "targeting_spec": {}\n}',
		required: true,
		displayOptions: { show: show('getAudienceSizing') },
		description:
			'Request object with targeting criteria and optional objective_type, creative_types, placement_group, and auto_targeting_enabled',
	},
	// ----------------------------------
	// ad_groups:processDynamicTitlesCsv
	// ----------------------------------
	{
		displayName: 'Ad Group ID',
		name: 'adGroupId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('processDynamicTitlesCsv') },
		description: 'Numeric ad group ID (up to 18 digits)',
	},
	{
		displayName: 'Request ID',
		name: 'request_id',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('processDynamicTitlesCsv') },
		description:
			'Request_id returned by Get Dynamic Titles Upload URL after uploading the CSV to its presigned upload_url',
	},
	// ----------------------------------
	// ad_groups:getDynamicTitlesDownloadUrl
	// ----------------------------------
	{
		displayName: 'Ad Group ID',
		name: 'adGroupId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getDynamicTitlesDownloadUrl') },
		description: 'Numeric ad group ID (up to 18 digits)',
	},
	// ----------------------------------
	// ad_groups:getDynamicTitlesStatus
	// ----------------------------------
	{
		displayName: 'Ad Group ID',
		name: 'adGroupId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getDynamicTitlesStatus') },
		description: 'Numeric ad group ID (up to 18 digits)',
	},
	// ----------------------------------
	// ad_groups:getDynamicTitlesUploadUrl
	// ----------------------------------
	{
		displayName: 'Ad Group ID',
		name: 'adGroupId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getDynamicTitlesUploadUrl') },
		description: 'Numeric ad group ID (up to 18 digits)',
	},
	// ----------------------------------
	//      ad_groups:getBidFloors
	// ----------------------------------
	{
		displayName: 'Bid Floor Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 10 },
		default:
			'{\n  "bid_floor_specs": [\n    {\n      "billable_event": "CLICKTHROUGH",\n      "currency": "USD"\n    }\n  ]\n}',
		required: true,
		displayOptions: { show: show('getBidFloors') },
		description: 'Request object with required bid_floor_specs and optional targeting_spec',
	},
	// ----------------------------------
	// ad_groups:listByPromotionIds
	// ----------------------------------
	{
		displayName: 'Promotion IDs',
		name: 'promotion_ids',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('listByPromotionIds') },
		description: 'Comma-separated promotion IDs (1 to 50)',
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: show('listByPromotionIds') },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: {
			show: { resource: ['adGroup'], operation: ['listByPromotionIds'], returnAll: [false] },
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Order',
		name: 'order',
		type: 'options',
		options: ['ASCENDING', 'DESCENDING'].map((value) => ({ name: value, value })),
		default: 'ASCENDING',
		displayOptions: { show: show('listByPromotionIds') },
		description: 'Sort by ID',
	},
];

