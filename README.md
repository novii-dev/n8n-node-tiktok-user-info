# n8n Node: TikTok User Info API

This n8n node provides information about a TikTok user including details: name, nickname, ID, bio, followers/following
numbers, play, share and comment count, etc.

Since TikTok doesn't provide a good and free API, this node helps you retrieve data from it as an Unofficial API,
powered by [Apify](https://apify.com?fpr=7hce1m).

## Features

- **User details** - Retrieve all user-related information with remarkable speed and efficiency.
- **Real-time data** - Authentic, real-time data from TikTok. No pre-built databases.
- **Flexible Inputs** - Search by username, user ID, or profile URL.

---

## Installation

To install this node in your n8n instance:

1. Go to **Settings > Community Nodes**.
2. Click **Install a community node**.
3. Enter `n8n-nodes-tiktok-user-info-api` and click **Install**.

---

## Configuration

### Authentication

This node requires an Apify account. You can authenticate using:

- **Apify API Key**: Your personal API token from the Apify Console.
- **Apify OAuth2**: Direct authentication via Apify's OAuth flow.

### Input Parameters

| **FIELD** | **Type** | **Description**                                                   |
|-----------|----------|-------------------------------------------------------------------|
| usernames | List     | List of TikTok usernames to scrape. Has higher priority than URL. |
| userIds   | List     | List of TikTok User IDs.                                          |
| urls      | List     | List of TikTok profile URLs.                                      |
| username  | String   | Single TikTok username. Default: `nike`.                          |
| userId    | String   | Single TikTok User ID.                                            |
| url       | String   | Single TikTok profile URL.                                        |

---

## Output Example

The node returns a JSON object for each user found. Example:

```json
{
	"uid": "208464585232822272",
	"unique_id": "nike",
	"nickname": "Nike",
	"bio_url": "https://linkin.bio/nike",
	"total_favorited": 18443294,
	"twitter_id": "",
	"twitter_name": "",
	"account_type": 3,
	"ad_virtual": false,
	"advance_feature_item_order": [
		20
	],
	"apple_account": 0,
	"avatar_168x168": {
		"uri": "tos-useast5-avt-0068-tx/908fe11a62bf22cd36dbea27296d670c",
		"url_list": [
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_168x168.webp",
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_168x168.jpeg"
		],
		"url_prefix": null
	},
	"avatar_300x300": {
		"uri": "tos-useast5-avt-0068-tx/908fe11a62bf22cd36dbea27296d670c",
		"url_list": [
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_300x300.webp",
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_300x300.jpeg"
		],
		"url_prefix": null
	},
	"avatar_larger": {
		"uri": "tos-useast5-avt-0068-tx/908fe11a62bf22cd36dbea27296d670c",
		"url_list": [
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_1080x1080.webp",
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_1080x1080.jpeg"
		],
		"url_prefix": null
	},
	"avatar_medium": {
		"uri": "tos-useast5-avt-0068-tx/908fe11a62bf22cd36dbea27296d670c",
		"url_list": [
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_720x720.webp",
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_720x720.jpeg"
		],
		"url_prefix": null
	},
	"avatar_thumb": {
		"uri": "tos-useast5-avt-0068-tx/908fe11a62bf22cd36dbea27296d670c",
		"url_list": [
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_100x100.webp",
			"https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/908fe11a62bf22cd36dbea27296d670c~c5_100x100.jpeg"
		],
		"url_prefix": null
	},
	"aweme_count": 780,
	"bio_secure_url": "https://www.tiktok.com/link",
	"biz_account_info": {
		"added_contact_and_link_list": null,
		"coupon_list": null,
		"leads_gen": {
			"action_name": "",
			"business_data": "",
			"has_leads_gen": false,
			"page_id": 0,
			"schema_url": ""
		},
		"permission_list": [
			"001001",
			"001002",
			"001003",
			"001004",
			"001005",
			"002001",
			"002002",
			"002005",
			"004001",
			"004006",
			"004009",
			"004012",
			"006001",
			"007001",
			"007003",
			"007004",
			"007005",
			"008001",
			"010001",
			"010002",
			"010003",
			"015001",
			"015002",
			"015003",
			"018003",
			"020001",
			"021001",
			"018001"
		]
	},
	"can_message_follow_status_list": [
		0,
		1,
		2,
		4
	],
	"category": "Sports, Fitness & Outdoors",
	"commerce_user_info": {
		"ad_revenue_rits": null
	},
	"commerce_user_level": 0,
	"custom_verify": "",
	"display_qna_on_profile": 1,
	"enterprise_verify_reason": "Verified account",
	"favoriting_count": 0,
	"follow_status": 0,
	"follower_count": 5020466,
	"follower_status": 0,
	"following_count": 180,
	"forward_count": 0,
	"ins_id": "nike",
	"is_block": false,
	"is_blocked": false,
	"is_effect_artist": false,
	"is_star": false,
	"live_commerce": false,
	"live_push_notification_status": 2,
	"message_chat_entry": true,
	"mplatform_followers_count": 0,
	"music_tab_info": {
		"show_artist_pick_videos": false
	},
	"original_musician": {
		"digg_count": 0,
		"music_count": 0,
		"music_used_count": 0,
		"new_release_clip_ids": null
	},
	"privacy_setting": {
		"following_visibility": 2
	},
	"profile_tab_type": 0,
	"recommend_reason_relation": "",
	"room_id": 0,
	"sec_uid": "MS4wLjABAAAA_3ndMt8d_tECTdpKgCxcx238tOnQZX-20wqN01aMui5zQ7hsqSdff-jC5qYC-Cl_",
	"secret": 0,
	"share_info": {
		"bool_persist": 1,
		"now_invitation_card_image_urls": null,
		"share_desc": "Check out Nike! #TikTok",
		"share_desc_info": "TikTok: Make Every Second Count",
		"share_image_url": {
			"uri": "tos-useast5-p-0068-tx/105776f7806b459cb32f294ebd046503_1699287598",
			"url_list": [
				"https://p16-sign.tiktokcdn-us.com/obj/tos-useast5-p-0068-tx/105776f7806b459cb32f294ebd046503_1699287598",
				"https://p19-sign.tiktokcdn-us.com/obj/tos-useast5-p-0068-tx/105776f7806b459cb32f294ebd046503_1699287598"
			],
			"url_prefix": null
		},
		"share_title": "Join TikTok and see what I’ve been up to!",
		"share_title_myself": "",
		"share_title_other": "",
		"share_url": "https://www.tiktok.com/@nike"
	},
	"short_id": "0",
	"show_effect_list": true,
	"show_favorite_list": false,
	"signature": "",
	"signature_language": "un",
	"story_status": 0,
	"supporting_ngo": {},
	"tab_settings": {
		"private_tab": {
			"private_tab_style": 1,
			"show_private_tab": false
		}
	},
	"verification_type": 0,
	"video_icon": {
		"uri": "",
		"url_list": [],
		"url_prefix": null
	},
	"watch_status": false,
	"with_commerce_enterprise_tab_entry": false,
	"with_commerce_entry": false,
	"with_new_goods": false,
	"youtube_channel_id": "",
	"youtube_channel_title": ""
}
```

---

## Ethical Use and Data Practices

This scraper operates **without logging in to TikTok**. It only processes data that's **publicly displayed and
accessible to everyone**.

We've implemented robust technical measures to ensure the scraper operates gently and **doesn't impose an undue burden
on TikTok's servers**. Our purpose is to facilitate **responsible research and public data analysis**.

---

## Related TikTok Scrapers

If you need other types of TikTok data, you can use these dedicated scrapers:

| [🗣️ TikTok Comment + Replies](https://apify.com/xtdata/tiktok-comment-scraper?fpr=7hce1m)                                          | [🏆 TikTok Scraper Ultimate](https://apify.com/novi/tiktok-scraper-ultimate?fpr=7hce1m)               | [🔍 Advanced Search TikTok](https://apify.com/novi/advanced-search-tiktok-api?fpr=7hce1m)  |
|-------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------|
| [⚡ Fast TikTok API (No WM)](https://apify.com/novi/fast-tiktok-api?fpr=7hce1m)                                                      | [👤 Tiktok User Profile API](https://apify.com/novi/tiktok-user-info-api?fpr=7hce1m)                  | [🔍 Advanced Search TikTok](https://apify.com/novi/advanced-search-tiktok-api?fpr=7hce1m)  |
| [🔎 TikTok Search Scraper](https://apify.com/novi/tiktok-search-api?fpr=7hce1m)                                                     | [📈 Tiktok Trend API](https://apify.com/novi/tiktok-trend-api?fpr=7hce1m)                             | [💬 TikTok Comment API](https://apify.com/novi/tiktok-comment-api?fpr=7hce1m)              |
| [🎞️ TikTok Profile Videos API](https://apify.com/novi/tiktok-user-api?fpr=7hce1m)                                                  | [#️⃣ TikTok Hashtag API](https://apify.com/novi/tiktok-hashtag-api?fpr=7hce1m)                        | [🎵 TikTok Sound Music API](https://apify.com/novi/tiktok-sound-api?fpr=7hce1m)            |
| [👥 TikTok Followers API](https://apify.com/novi/tiktok-followers-api?fpr=7hce1m)                                                   | [🔢 Multiple Hashtags Scraper](https://apify.com/novi/multiple-tiktok-hashtag-scraper?fpr=7hce1m)     | [🏆 TikTok Scraper Ultimate](https://apify.com/novi/tiktok-scraper-ultimate?fpr=7hce1m)    |
| [🎶 TikTok Music Trend API](https://apify.com/novi/tiktok-music-trend-api?fpr=7hce1m)                                               | [🛍️ TikTok Shop Scraper](https://apify.com/novi/tiktok-shop-scraper?fpr=7hce1m)                      | [💰 TikTok Scraper (Pay per video)](https://apify.com/novi/fast-tiktok-scraper?fpr=7hce1m) |
| [📄 Fast TikTok API (Simple)](https://www.google.com/search?q=https://apify.com/novi/fast-tiktok-api-with-simple-result?fpr=7hce1m) | [🆔 TikTok User Profile Scraper](https://apify.com/xtdata/tiktok-user-information-scraper?fpr=7hce1m) | [📍 TikTok Location API](https://apify.com/novi/tiktok-location-api?fpr=7hce1m)            |
| [🤖 TikTok AI Video Scraper](https://apify.com/novi/tiktok-ai-video-scraper?fpr=7hce1m)                                             | [🗯️ TikTok Comment (Novi)](https://apify.com/novi/tiktok-comment-scraper?fpr=7hce1m)                 | [🏷️ TikTok Scraper (Fixed price)](https://apify.com/xtdata/tiktok-scraper?fpr=7hce1m)     |
|                                                                                                                                     |                                                                                                       |                                                                                            |
