const user: { readonly name:string; age?:number; email:string } = {
  name: '侍太郎',
  email:'tarosamurai@example.com',
};

user.age = 30;
console.log(user);