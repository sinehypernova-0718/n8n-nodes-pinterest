import type { INodeProperties } from 'n8n-workflow';

const show = (operation: string) => ({ resource: ['campaign'], operation: [operation] });
const operations = [
	'list',
	'create',
	'update',
	'get',
	'getAnalytics',
	'getDeliveryEstimates',
	'getTargetingAnalytics',
	'getPinsAnalytics',
];
const dateFields = (operation: string): INodeProperties[] =>
	(['start_date', 'end_date'] as const).map((name) => ({
		displayName: name === 'start_date' ? 'Start Date' : 'End Date',
		name,
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show(operation) },
		description: 'Metric reporting date in YYYY-MM-DD format (UTC)',
	}));
const commonAnalyticsFields = (operation: string): INodeProperties[] => [
	...dateFields(operation),
	{
		displayName: 'Columns',
		name: 'columns',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show(operation) },
		description: 'Comma-separated metric columns to retrieve',
	},
	{
		displayName: 'Granularity',
		name: 'granularity',
		type: 'options',
		options: ['TOTAL', 'DAY', 'HOUR', 'WEEK', 'MONTH'].map((value) => ({ name: value, value })),
		default: 'TOTAL',
		required: true,
		displayOptions: { show: show(operation) },
		description: 'Time interval for analytics; HOUR has a maximum 3 day range',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show(operation) },
		options: [
			...['click_window_days', 'engagement_window_days', 'view_window_days'].map((name) => ({
				displayName: name.replace(/_/g, ' '),
				name,
				type: 'options' as const,
				options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
				default: name === 'view_window_days' ? 1 : 30,
				description: `Conversion attribution window for ${name.replace(/_/g, ' ')}`,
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
];

export const campaignFields: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['campaign'] } },
		options: [
			{
				name: 'Create Campaigns',
				value: 'create',
				description: 'Create campaigns in a batch',
				action: 'Create campaigns',
			},
			{
				name: 'Get Campaign',
				value: 'get',
				description: 'Get one campaign',
				action: 'Get a campaign',
			},
			{
				name: 'Get Campaign Analytics',
				value: 'getAnalytics',
				description: 'Get campaign metrics',
				action: 'Get campaign analytics',
			},
			{
				name: 'Get Campaign Delivery Estimates',
				value: 'getDeliveryEstimates',
				description: 'Estimate campaign delivery',
				action: 'Get campaign delivery estimates',
			},
			{
				name: 'Get Pins Analytics',
				value: 'getPinsAnalytics',
				description: 'Get promoted Pin analytics',
				action: 'Get pins analytics',
			},
			{
				name: 'Get Targeting Analytics for Campaigns',
				value: 'getTargetingAnalytics',
				description: 'Break down campaign analytics by targeting type',
				action: 'Get campaign targeting analytics',
			},
			{
				name: 'List Campaigns',
				value: 'list',
				description: 'List campaigns with bookmark pagination',
				action: 'List campaigns',
			},
			{
				name: 'Update Campaigns',
				value: 'update',
				description: 'Update campaigns in a batch',
				action: 'Update campaigns',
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
		displayOptions: { show: { resource: ['campaign'], operation: operations } },
		description: 'Numeric ID of the ad account (up to 18 digits)',
	},
	// ----------------------------------
	//          campaign:list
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
		displayOptions: { show: { resource: ['campaign'], operation: ['list'], returnAll: [false] } },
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
				displayName: 'Order',
				name: 'order',
				type: 'options',
				options: ['ASCENDING', 'DESCENDING'].map((value) => ({ name: value, value })),
				default: 'ASCENDING',
				description: 'Sort campaigns by ID',
			},
			{
				displayName: 'Campaign IDs',
				name: 'campaign_ids',
				type: 'string',
				default: '',
				description: 'Comma-separated campaign IDs to filter the list (up to 250)',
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
				description: 'Filter by campaign status',
			},
		],
	},
	// ----------------------------------
	//         campaign:create
	// ----------------------------------
	{
		displayName: 'Campaigns (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default:
			'[\n  {\n    "name": "",\n    "objective_type": "AWARENESS",\n    "status": "PAUSED"\n  }\n]',
		required: true,
		displayOptions: { show: show('create') },
		description:
			'Batch of 1 to 30 campaign objects. Each requires name and objective_type. Budgets use advertiser microcurrency.',
	},
	// ----------------------------------
	//         campaign:update
	// ----------------------------------
	{
		displayName: 'Campaign Updates (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default: '[\n  {\n    "id": "",\n    "status": "PAUSED"\n  }\n]',
		required: true,
		displayOptions: { show: show('update') },
		description: 'Batch of 1 to 30 campaign updates. Each item requires a numeric ID.',
	},
	// ----------------------------------
	//           campaign:get
	// ----------------------------------
	{
		displayName: 'Campaign ID',
		name: 'campaignId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('get') },
		description: 'Numeric campaign ID (up to 18 digits)',
	},
	// ----------------------------------
	//      campaign:getAnalytics
	// ----------------------------------
	...commonAnalyticsFields('getAnalytics'),
	{
		displayName: 'Campaign IDs',
		name: 'campaign_ids',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getAnalytics') },
		description: 'Comma-separated campaign IDs (up to 250)',
	},
	// ----------------------------------
	//  campaign:getDeliveryEstimates
	// ----------------------------------
	{
		displayName: 'Campaign Estimate Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 14 },
		default:
			'[\n  {\n    "objective_type": "CONSIDERATION",\n    "budget_duration_type": "FIXED_DAILY",\n    "start_date": "2026-12-05",\n    "daily_spend_cap": 50000000,\n    "ad_groups": [\n      { "targeting_spec": {} }\n    ]\n  }\n]',
		required: true,
		displayOptions: { show: show('getDeliveryEstimates') },
		description:
			'Exactly one estimate campaign object. This endpoint is beta, unavailable to all apps, and disabled in Sandbox.',
	},
	// ----------------------------------
	// campaign:getTargetingAnalytics
	// ----------------------------------
	...commonAnalyticsFields('getTargetingAnalytics'),
	{
		displayName: 'Campaign IDs',
		name: 'campaign_ids',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getTargetingAnalytics') },
		description: 'Comma-separated campaign IDs (up to 250)',
	},
	{
		displayName: 'Targeting Types',
		name: 'targeting_types',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getTargetingAnalytics') },
		description: 'Comma-separated targeting breakdown types (1 to 14)',
	},
	{
		displayName: 'Attribution Types',
		name: 'attribution_types',
		type: 'string',
		default: '',
		displayOptions: { show: show('getTargetingAnalytics') },
		description:
			'Comma-separated attribution types for the conversion report (max 2). Pinterest does not publish an explicit enum for attribution_types in the public API docs.',
	},
	// ----------------------------------
	//      campaign:getPinsAnalytics
	// ----------------------------------
	...commonAnalyticsFields('getPinsAnalytics'),
	{
		displayName: 'Ad IDs',
		name: 'ad_ids',
		type: 'string',
		default: '',
		displayOptions: { show: show('getPinsAnalytics') },
		description:
			'Comma-separated Ad IDs (up to 250); provide this or both Campaign IDs and Pin IDs',
	},
	{
		displayName: 'Campaign IDs',
		name: 'campaign_ids',
		type: 'string',
		default: '',
		displayOptions: { show: show('getPinsAnalytics') },
		description: 'Comma-separated campaign IDs; required with Pin IDs when Ad IDs are omitted',
	},
	{
		displayName: 'Pin IDs',
		name: 'pin_ids',
		type: 'string',
		default: '',
		displayOptions: { show: show('getPinsAnalytics') },
		description:
			'Comma-separated Pin IDs (up to 100); required with Campaign IDs when Ad IDs are omitted',
	},
];
