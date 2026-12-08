type Post = {
 id: number;          // id
 title: string;       // タイトル
 body: string;        // 本文
 published: boolean;  // 公開済みかどうか
};

// 編集中のタスクを表す型（なんでも入力オッケー）
type EditingPost = Partial<Post>;

// 一覧表示用のタスクを表す型（必要なものだけ抽出したい）
type SummaryPost = Pick<Post, 'id' | 'title'>;

// 公開済みのタスクを表す型（内容を変更不可）
type PublishedPost = Readonly<Post>;
