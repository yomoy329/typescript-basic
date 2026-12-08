type Task = {
  id: number;
  title: string;
  discription?:string;
  completed:boolean;
};

// 編集中のタスクを表す型（なんでも入力オッケー）
type EditingTask = Partial<Task>;

// 一覧表示用のタスクを表す型（必要なものだけ抽出したい）
type SummaryTask = Pick<Task, 'id' | 'title'>;

// 完了済みのタスクを表す型（内容を変更不可）
type CompletedTask = Readonly<Task>;

const editingTask: EditingTask = {
  title:'TypeScriptの基礎を学ぼう'
};

const summaryTask: SummaryTask = {
  id: 1,
  title:'Todoアプリの開発',
};

const completedTask: CompletedTask = {
  id: 2,
  title: 'JamvaScriptの基礎を学ぼう',
  completed: true,
};

editingTask.completed = false;
summaryTask.title = 'ポートフォリオの作成'


console.log('↓編集中のタスクです↓');
console.log(editingTask);
console.log('↓一覧表示用のタスクです↓');
console.log(summaryTask);
console.log('↓完了済みのタスクです↓');
console.log(completedTask);
