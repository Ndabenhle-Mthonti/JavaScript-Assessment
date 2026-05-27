const post = {
  username: "alex_codes",
  caption:  "Just shipped my first npm package! 🚀",
  likes:    142,
  comments: [
    "Congrats!",
    "That's awesome!",
    "Which package? "
  ],

  // method — increases likes by 1
  addLike() {
    this.likes++;
  },
};

// call addLike()
post.addLike();  // likes is now 143

// object destructuring
const { username, caption } = post;
console.log(username);  // "alex_codes"
console.log(caption);   // "Just shipped my first npm package! 🚀"
