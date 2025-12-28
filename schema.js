export const typeDefs = `#graphql

    type Game {
        id: ID!
        title: String!
        description: String!
        platform: [String!]!
        reviews: [Review!]
    }

    type Review {
        id: ID!
        content: String!
        rating: Int!
        game: Game!
        author: Author!
    }

    type Author {
        id: ID!
        name: String!
        verified: Boolean!
        reviews: [Review!]
    }

    type Query {
        games: [Game!]!
        game(id: ID!): Game
        reviews: [Review!]!
        review(id: ID!): Review
        authors: [Author!]!
        author(id: ID!): Author
    }

    type Mutation {
        addGame(input: AddGameInput!): Game!
        addReview(input: AddReviewInput!): Review!
        addAuthor(input: AddAuthorInput!): Author!
        deleteGame(id: ID!): Game!
        deleteReview(id: ID!): Review!
        deleteAuthor(id: ID!): Author!
        updateGame(id: ID!, input: UpdateGameInput!): Game!
        updateReview(id: ID!, input: UpdateReviewInput!): Review!
        updateAuthor(id: ID!, input: UpdateAuthorInput!): Author!

    }

    input AddGameInput {
        title: String!
        platform: [String!]!
    }

    input AddReviewInput {
        content: String!
        rating: Int!
        game_id: ID!
        author_id: ID!
    }

    input AddAuthorInput {
        name: String!
        verified: Boolean!
    }

    input UpdateGameInput {
        title: String!
        platform: [String!]!
    }

    input UpdateReviewInput {
        content: String!
        rating: Int!
    }

    input UpdateAuthorInput {
        name: String!
        verified: Boolean!
    }
`;

// int, float, string, boolean, ID