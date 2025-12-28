import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import db from './_db.js';
const { games, authors, reviews } = db;

const resolvers = {
    Query: {
        games: () => games,
        game: (_, { id }) => games.find((game) => game.id === id),
        reviews: () => reviews,
        review: (_, { id }) => reviews.find((review) => review.id === id),
        authors: () => authors,
        author: (_, { id }) => authors.find((author) => author.id === id),
    },
    Game: {
        reviews: (game) => reviews.filter((review) => review.game_id === game.id),
    },
    Review: {
        game: (review) => games.find((game) => game.id === review.game_id),
        author: (review) => authors.find((author) => author.id === review.author_id),
    },
    Author: {
        reviews: (author) => reviews.filter((review) => review.author_id === author.id),
    },
    Mutation: {
        addGame: (_, { input }) => {
            const newGame = {
                id: String(games.length + 1),
                title: input.title,
                description: '', // Default empty description since mutation doesn't include it
                platform: input.platform,
            };
            games.push(newGame);
            return newGame;
        },
        addReview: (_, { input }) => {
            const newReview = {
                id: String(reviews.length + 1),
                content: input.content,
                rating: input.rating,
                game_id: input.game_id,
                author_id: input.author_id,
            };
            reviews.push(newReview);
            return newReview;
        },
        addAuthor: (_, { input }) => {
            const newAuthor = {
                id: String(authors.length + 1),
                name: input.name,
                verified: input.verified,
            };
            authors.push(newAuthor);
            return newAuthor;
        },
        updateGame: (_, { id, input }) => {
            const gameIndex = games.findIndex((game) => game.id === id);
            if (gameIndex === -1) {
                throw new Error(`Game with id ${id} not found`);
            }
            games[gameIndex] = { ...games[gameIndex], title: input.title, platform: input.platform };
            return games[gameIndex];
        },
        updateReview: (_, { id, input }) => {
            const reviewIndex = reviews.findIndex((review) => review.id === id);
            if (reviewIndex === -1) {
                throw new Error(`Review with id ${id} not found`);
            }
            reviews[reviewIndex] = { ...reviews[reviewIndex], content: input.content, rating: input.rating, game_id: input.game_id, author_id: input.author_id };
            return reviews[reviewIndex];
        },
        updateAuthor: (_, { id, input }) => {
            const authorIndex = authors.findIndex((author) => author.id === id);
            if (authorIndex === -1) {
                throw new Error(`Author with id ${id} not found`);
            }
            authors[authorIndex] = { ...authors[authorIndex], name: input.name, verified: input.verified };
            return authors[authorIndex];
        },
        deleteGame: (_, { id }) => {
            const gameIndex = games.findIndex((game) => game.id === id);
            if (gameIndex === -1) {
                throw new Error(`Game with id ${id} not found`);
            }
            const deletedGame = games[gameIndex];
            games.splice(gameIndex, 1);
            // Also delete associated reviews
            const reviewIndices = reviews
                .map((review, index) => review.game_id === id ? index : -1)
                .filter(index => index !== -1)
                .reverse(); // Reverse to delete from end to avoid index shifting
            reviewIndices.forEach(index => reviews.splice(index, 1));
            return deletedGame;
        },
        deleteReview: (_, { id }) => {
            const reviewIndex = reviews.findIndex((review) => review.id === id);
            if (reviewIndex === -1) {
                throw new Error(`Review with id ${id} not found`);
            }
            const deletedReview = reviews[reviewIndex];
            reviews.splice(reviewIndex, 1);
            return deletedReview;
        },
        deleteAuthor: (_, { id }) => {
            const authorIndex = authors.findIndex((author) => author.id === id);
            if (authorIndex === -1) {
                throw new Error(`Author with id ${id} not found`);
            }
            const deletedAuthor = authors[authorIndex];
            authors.splice(authorIndex, 1);
            // Also delete associated reviews
            const reviewIndices = reviews
                .map((review, index) => review.author_id === id ? index : -1)
                .filter(index => index !== -1)
                .reverse(); // Reverse to delete from end to avoid index shifting
            reviewIndices.forEach(index => reviews.splice(index, 1));
            return deletedAuthor;
        },
    },
};

//server setup
const server = new ApolloServer({
    typeDefs,
    resolvers,
});

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});

console.log(`🚀 Server is running at ${url}`);