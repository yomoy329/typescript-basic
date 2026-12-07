"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const editingTask = {
    title: 'TypeScriptの基礎を学ぼう'
};
const summaryTask = {
    id: 1,
    title: 'Todoアプリの開発',
};
const completedTask = {
    id: 2,
    title: 'JamvaScriptの基礎を学ぼう',
    completed: true,
};
editingTask.completed = false;
summaryTask.title = 'ポートフォリオの作成';
console.log('↓編集中のタスクです↓');
console.log(editingTask);
console.log('↓一覧表示用のタスクです↓');
console.log(summaryTask);
console.log('↓完了済みのタスクです↓');
console.log(completedTask);
//# sourceMappingURL=utility.js.map