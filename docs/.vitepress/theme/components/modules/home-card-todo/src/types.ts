export interface TodoData {
  /**
   * 标题
   */
  title: string,
  /**
   * 空待办事项描述
   */
  emptyDescription: string,
  /**
   * 待办事项列表
   */
  todo: TodoItem[],
}

export interface TodoItem {
  /**
   * 待办事项
   */
  text: string;
  /**
   * 待办详细说明，仅 PC 端鼠标悬浮时显示
   */
  tooltip: string;
}