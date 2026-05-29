const post = {
  username: "alex_codes",
  caption:  "Just shipped my first npm package! 🚀",
  likes:    142,
  comments: [
    "Congrats!",
    "That's awesome!",
    "Which package? "
  ],

 
  addLike() {
    this.likes++;
  },
};


post.addLike();  


const { username, caption } = post;
console.log(username);  
