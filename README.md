# GraphQL Server - Game Reviews API

A GraphQL server built with Apollo Server that manages games, reviews, and authors. This project demonstrates full CRUD (Create, Read, Update, Delete) operations for a game review system.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will start at `http://localhost:4000`

## 📚 Project Structure

- `schema.js` - GraphQL type definitions and schema
- `index.js` - Apollo Server setup and resolvers
- `_db.js` - In-memory database (arrays of games, authors, reviews)

## 🔍 Data Models

### Game
- `id: ID!` - Unique identifier
- `title: String!` - Game title
- `description: String!` - Game description
- `platform: [String!]!` - Available platforms (array)
- `reviews: [Review!]` - Associated reviews

### Review
- `id: ID!` - Unique identifier
- `content: String!` - Review content
- `rating: Int!` - Rating (integer)
- `game: Game!` - Associated game
- `author: Author!` - Review author

### Author
- `id: ID!` - Unique identifier
- `name: String!` - Author name
- `verified: Boolean!` - Verification status
- `reviews: [Review!]` - Author's reviews

## 📖 CRUD Operations

### READ Operations (Queries)

#### Get All Games
```graphql
query {
  games {
    id
    title
    description
    platform
    reviews {
      id
      content
      rating
      author {
        name
      }
    }
  }
}
```

#### Get Single Game by ID
```graphql
query {
  game(id: "1") {
    id
    title
    platform
    reviews {
      id
      content
      rating
    }
  }
}
```

#### Get All Reviews
```graphql
query {
  reviews {
    id
    content
    rating
    game {
      title
      platform
    }
    author {
      name
      verified
    }
  }
}
```

#### Get Single Review by ID
```graphql
query {
  review(id: "1") {
    id
    content
    rating
    game {
      title
    }
    author {
      name
    }
  }
}
```

#### Get All Authors
```graphql
query {
  authors {
    id
    name
    verified
    reviews {
      id
      content
      rating
      game {
        title
      }
    }
  }
}
```

#### Get Single Author by ID
```graphql
query {
  author(id: "1") {
    id
    name
    verified
    reviews {
      id
      content
      rating
    }
  }
}
```

### CREATE Operations (Mutations)

#### Add a New Game
```graphql
mutation {
  addGame(input: {
    title: "The Legend of Zelda: Breath of the Wild"
    platform: ["Switch", "Wii U"]
  }) {
    id
    title
    platform
    description
  }
}
```

**Input Fields:**
- `title: String!` - Game title (required)
- `platform: [String!]!` - Array of platforms (required)

**Note:** The `description` field is automatically set to an empty string.

#### Add a New Review
```graphql
mutation {
  addReview(input: {
    content: "An amazing open-world adventure!"
    rating: 10
    game_id: "1"
    author_id: "1"
  }) {
    id
    content
    rating
    game {
      title
    }
    author {
      name
    }
  }
}
```

**Input Fields:**
- `content: String!` - Review content (required)
- `rating: Int!` - Rating score (required)
- `game_id: ID!` - ID of the game being reviewed (required)
- `author_id: ID!` - ID of the review author (required)

#### Add a New Author
```graphql
mutation {
  addAuthor(input: {
    name: "Luigi"
    verified: true
  }) {
    id
    name
    verified
  }
}
```

**Input Fields:**
- `name: String!` - Author name (required)
- `verified: Boolean!` - Verification status (required)

### UPDATE Operations (Mutations)

#### Update a Game
```graphql
mutation {
  updateGame(id: "1", input: {
    title: "Updated Game Title"
    platform: ["Switch", "PC"]
  }) {
    id
    title
    platform
  }
}
```

**Parameters:**
- `id: ID!` - Game ID to update (required)
- `input: UpdateGameInput!` - Update data (required)
  - `title: String!` - New title
  - `platform: [String!]!` - New platforms array

**Error:** Throws an error if the game with the given ID is not found.

#### Update a Review
```graphql
mutation {
  updateReview(id: "1", input: {
    content: "Updated review content"
    rating: 9
    game_id: "2"
    author_id: "1"
  }) {
    id
    content
    rating
    game {
      title
    }
    author {
      name
    }
  }
}
```

**Parameters:**
- `id: ID!` - Review ID to update (required)
- `input: UpdateReviewInput!` - Update data (required)
  - `content: String!` - New review content
  - `rating: Int!` - New rating
  - `game_id: ID!` - New game ID (optional in schema but implemented)
  - `author_id: ID!` - New author ID (optional in schema but implemented)

**Error:** Throws an error if the review with the given ID is not found.

#### Update an Author
```graphql
mutation {
  updateAuthor(id: "1", input: {
    name: "Mario Updated"
    verified: false
  }) {
    id
    name
    verified
  }
}
```

**Parameters:**
- `id: ID!` - Author ID to update (required)
- `input: UpdateAuthorInput!` - Update data (required)
  - `name: String!` - New author name
  - `verified: Boolean!` - New verification status

**Error:** Throws an error if the author with the given ID is not found.

### DELETE Operations (Mutations)

#### Delete a Game
```graphql
mutation {
  deleteGame(id: "1") {
    id
    title
  }
}
```

**Parameters:**
- `id: ID!` - Game ID to delete (required)

**Behavior:**
- Deletes the game and all associated reviews (cascading delete)
- Returns the deleted game object

**Error:** Throws an error if the game with the given ID is not found.

#### Delete a Review
```graphql
mutation {
  deleteReview(id: "1") {
    id
    content
    rating
  }
}
```

**Parameters:**
- `id: ID!` - Review ID to delete (required)

**Behavior:**
- Deletes only the specified review
- Returns the deleted review object

**Error:** Throws an error if the review with the given ID is not found.

#### Delete an Author
```graphql
mutation {
  deleteAuthor(id: "1") {
    id
    name
  }
}
```

**Parameters:**
- `id: ID!` - Author ID to delete (required)

**Behavior:**
- Deletes the author and all associated reviews (cascading delete)
- Returns the deleted author object

**Error:** Throws an error if the author with the given ID is not found.

## 🔗 Relationships

The GraphQL schema automatically resolves relationships:

- **Game → Reviews**: A game can have multiple reviews
- **Review → Game**: Each review belongs to one game
- **Review → Author**: Each review has one author
- **Author → Reviews**: An author can have multiple reviews

## 📝 Example: Complete Workflow

Here's an example of a complete workflow:

```graphql
# 1. Create an author
mutation {
  addAuthor(input: {
    name: "New Reviewer"
    verified: true
  }) {
    id
    name
  }
}

# 2. Create a game
mutation {
  addGame(input: {
    title: "New Game"
    platform: ["PC", "PS5"]
  }) {
    id
    title
  }
}

# 3. Create a review linking the author and game
mutation {
  addReview(input: {
    content: "Great game!"
    rating: 9
    game_id: "6"  # ID from step 2
    author_id: "4"  # ID from step 1
  }) {
    id
    content
    rating
  }
}

# 4. Query the game with its reviews
query {
  game(id: "6") {
    title
    reviews {
      content
      rating
      author {
        name
        verified
      }
    }
  }
}

# 5. Update the review
mutation {
  updateReview(id: "8", input: {
    content: "Updated: Even better than I thought!"
    rating: 10
    game_id: "6"
    author_id: "4"
  }) {
    id
    content
    rating
  }
}

# 6. Delete the review
mutation {
  deleteReview(id: "8") {
    id
  }
}
```

## ⚠️ Important Notes

1. **In-Memory Storage**: This server uses in-memory arrays for data storage. All data is lost when the server restarts.

2. **Cascading Deletes**: 
   - Deleting a game also deletes all its reviews
   - Deleting an author also deletes all their reviews

3. **ID Generation**: New records are assigned IDs based on the current array length + 1. This is a simple approach and may cause conflicts in production.

4. **Error Handling**: All update and delete operations throw errors if the specified ID doesn't exist.

5. **GraphQL Playground**: Once the server is running, you can access the GraphQL Playground at `http://localhost:4000` to test queries and mutations interactively.

## 🛠️ Technologies Used

- **Apollo Server** - GraphQL server framework
- **GraphQL** - Query language for APIs
- **Node.js** - JavaScript runtime

## 📄 License

ISC

