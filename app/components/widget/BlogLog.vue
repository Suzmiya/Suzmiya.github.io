<script setup lang="ts">
import site from '~~/site.json'
</script>

<template>
<BlogWidget card title="更新日志">
	<ZDlGroup size="large" :items="site.log" />
</BlogWidget>
</template>
