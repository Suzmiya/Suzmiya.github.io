import type { FeedGroup } from '../app/types/feed'
// 友链检测 CLI 需要使用显式导入和相对路径
import { myFeed } from '../blog.config'
import managedGroups from './feeds.json'

export default managedGroups.map((group, index) => ({
	...group,
	entries: index === 0 ? [myFeed, ...group.entries] : group.entries,
})) satisfies FeedGroup[]
