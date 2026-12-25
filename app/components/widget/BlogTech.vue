<script setup lang="ts">
import { merge } from 'es-toolkit/object'
import { packageManager, version } from '~~/package.json'
import pnpmWorkspace from '~~/pnpm-workspace.yaml'
import { Icon } from '#components'


const appConfig = useAppConfig()
const { public: { arch, ci, nodeVersion, platform } } = useRuntimeConfig()


const ciPlatform = computed(() => {
	const iconName = ciIcons[ci]
	if (!iconName)
		return ''


	const iconNode = iconName.startsWith('http')
		? h('img', { src: iconName, alt: '' })
		: h(Icon, { name: iconName })


	return h('span', {}, [iconNode, ` ${ci.split(' ')[0]}`])
})


// @ts-expect-error pnpm-workspace.yaml 无类型定义
const packages = merge(...Object.values(pnpmWorkspace.catalogs))
const [pm, pmVersion] = packageManager.split('@') as [string, string]


const service = computed(() => ([
	...ci ? [{ label: '构建平台', value: ciPlatform }] : [],
	{ label: '图片存储', value: () => [h(Icon, { name: 'tabler:brand-github' }), ' GitHub'] },
	{ label: '软件协议', value: 'MIT' },
	{ label: '文章许可', value: appConfig.copyright.abbr },
	{ label: '规范域名', value: getDomain(appConfig.url) },
]))


const techstack = computed(() => ([
	{ label: 'Blog', value: version },
	{ label: 'Vue', value: packages.vue },
