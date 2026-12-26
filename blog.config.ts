import type { FeedEntry } from './app/types/feed'
import site from './site.json'

const basicConfig = {
	title: site.title,
	subtitle: site.subtitle,
	description: site.description,
	author: {
		name: site.author,
		avatar: site.avatar,
		email: '',
		homepage: 'https://yuki.hk/',
	},
	copyright: site.copyright,
	favicon: site.favicon,
	language: 'zh-CN',
	timeEstablished: site.timeEstablished,
	timeZone: 'Asia/Shanghai',
	url: 'https://yuki.hk/',
	defaultCategory: '未分类',
}

// 存储 nuxt.config 和 app.config 共用的配置
// 此处为启动时需要的配置，启动后可变配置位于 app/app.config.ts
// @keep-sorted
const blogConfig = {
	...basicConfig,

	article: {
		categories: Object.fromEntries(site.categories.map(({ name, icon, color }) => [name, { icon, color }])),
		/** 文章版式，首个为默认版式 */
		types: {
			tech: {},
			story: {},
		},
		/** 分类排序方式，键为排序字段，值为显示名称 */
		order: {
			date: '创建日期',
			updated: '更新日期',
			// title: '标题',
		},
		/** 使用 pnpm new 新建文章时自动生成自定义链接（permalink/abbrlink） */
		useRandomPremalink: false,
		/** 隐藏基于文件路由（不是自定义链接）的 URL /post 路径前缀 */
		hidePostPrefix: true,
		/** 禁止搜索引擎收录的路径 */
		robotsNotIndex: ['/preview', '/previews/*'],
	},

	/** 博客 Atom 订阅源 */
	feed: {
		/** 订阅源最大文章数量 */
		limit: site.feedLimit,
		/** 订阅源是否启用XSLT样式 */
		enableStyle: site.feedStyle,
	},

	/** 向 <head> 中添加脚本 */
	scripts: [
		// 统计服务请自行配置并取消注释
		// { 'src': 'https://zhi.example.site/zhi.js', 'data-website-id': 'xxx', 'defer': true },
		// { 'src': 'https://static.cloudflareinsights.com/beacon.min.js', 'data-cf-beacon': '{"token": "xxx"}', 'defer': true },
	],

	/** 文章统计配置 */
	stats: {
		/**
		 * 统计范围，匹配 content 下不含扩展名的路径（stem）；空数组统计全部内容
		 * 使用 SQL LIKE 语法：% 匹配任意长度字符，_ 匹配单个字符
		 * 多个范围取并集，如 ['posts/%', 'book/%']
		 */
		includePaths: ['posts/%'],
	},

	/** 评论服务请自行配置 */
	twikoo: {
		envId: site.comments,
		preload: 'https://cdn.jsdelivr.net',
	},
}

/** 用于生成 OPML 和友链页面配置 */
export const myFeed: FeedEntry = {
	author: blogConfig.author.name,
	sitenick: blogConfig.author.name,
	title: blogConfig.title,
	desc: blogConfig.subtitle || blogConfig.description,
	link: blogConfig.url,
	feed: new URL('/atom.xml', blogConfig.url).toString(),
	icon: blogConfig.favicon,
	avatar: blogConfig.author.avatar,
	archs: ['Nuxt', 'Vercel'],
	date: blogConfig.timeEstablished,
	comment: blogConfig.description,
}

export default blogConfig
