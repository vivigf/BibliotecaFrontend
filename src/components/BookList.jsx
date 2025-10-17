import {Grid, Paper, Typography } from "@mui/material";
import BookCard from "./BookCard";
import { LibraryBooks } from "@mui/icons-material";

export default function BookList({books, onEdit, onDelete, onCardClick}){

return (
        <>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LibraryBooks sx={{ mr: 1 }} color="action" /> 
                Lista de Libros ({books.length})
            </Typography>
            {books.length === 0 ? (
                <Paper elevation={1} sx={{ p: 4, textAlign: 'center', mt: 4, borderRadius: 2 }}>
                    <Typography color="text.secondary">
                        Biblioteca Vacia
                    </Typography>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {books.map((book) => (
                        <Grid item xs={12} sm={6} md={4} key={book.isbn}>
                            <BookCard
                                libro={book}
                                onEdit={() => onEdit(book)}
                                onDelete={() => onDelete(book.isbn)}
                                onCardClick={onCardClick}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}
        </>
    );
}