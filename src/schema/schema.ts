 const typeDefs = `#graphql
    type Book  {
        id:ID!,
    title: String
    author: String
    }
    
    type Query{
        books: [Book]
       book(id:ID!): Book
    }
    type Mutation{
        addBook(title:String,author:String):Book
     addClient(name:String, email:String):Client
     addSnapshot(title:String,content:String):Snapshot

    }

 `  


    const books = [
  {
    id:1,
    title: 'The Awakening',
    author: 'Kate Chopin',
  },
  {
    id:2,
    title: 'City of Glass',
    author: 'Paul Auster',
  },
    {
    id:3,
    title: 'City of Glass',
    author: 'Paul Auster',
  },
];

const resolvers = { 
  Query: {
    books: () => books,
    book:(parent, args, contextValue, info)=>{
        const Book ={id:2} 
return Book
    }
  },
  Mutation:{
    addBook:(parent,args,contextValue,info)=>{
        const newBook = { id:++books.length, title:args.title, author:args.author}
        books.push(newBook)
        return newBook
    }
  }
};

export{typeDefs, resolvers};