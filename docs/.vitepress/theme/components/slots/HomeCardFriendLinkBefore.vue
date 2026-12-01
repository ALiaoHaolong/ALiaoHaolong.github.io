<template>
  <LhlHomeCardTodo :title="todo + '画大饼'" emptyDescription="大饼吃撑了 QAQ" :todo="todoData" />
</template>

<script setup lang="ts">
import { todo } from "@/icons";
import { LhlHomeCardTodo } from "@/components/modules";
import type { LhlTodoItem } from "@/components/modules";

const todoData: LhlTodoItem[] = [
  {
    text: "文章目录的嵌套结构应用",
    tooltip: "使用嵌套目录整理文件夹内容",
  },
  {
    text: "图片目录的结构调整",
    tooltip: "将文章名作为图片目录名",
  },
  {
    text: "博客更新检测",
    tooltip: "若博客缓存不是最新，提示用户刷新",
  },
];
</script>

<style scoped lang="scss">

</style>