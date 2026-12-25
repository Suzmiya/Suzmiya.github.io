import type { FeedGroup } from '../app/types/feed'
// 友链检测 CLI 需要使用显式导入和相对路径
import { myFeed } from '../blog.config'
import managedLinks from './feeds.json'

export default [
	// #region Clarity
	{
		name: '网上邻居',
		desc: '欢迎来串门！',
		entries: [
			myFeed,
			...managedLinks,
		],
	},
	// #endregion
] satisfies FeedGroup[]
