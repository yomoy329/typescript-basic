interface Shop {
  readonly id :number;
  name: string;
  adress?: string;
}

const shopA :Shop = {
  id: 1,
  name: 'サムライ東京本店',
  adress: '東京都',
}

const shopB :Shop = {
  id: 2,
  name: 'サムライ大阪店',
  adress: '東京都',
}

const shopC :Shop = {
  id: 3,
  name: 'サムライオンライン店',
}

console.log(shopA);
console.log(shopB);
console.log(shopC);
