import { useState, useEffect } from "react";
import { Container, Typography, Snackbar, Alert, IconButton, Box } from "@mui/material";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import BookDetail from "./components/BookDetail";
import { obtener, agregar, actualizar, borrar } from "./service/api";
import { LibraryBooks, Close } from "@mui/icons-material";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [detail, setDetail] = useState(null); 

   const fetchBooks = async () => {
    try {
      const data = await obtener();
      setBooks(data);
    } catch (error) {
      console.error("Error al cargar libros:", error);
      setSnackbar({ open: true, message: "Error al cargar la biblioteca.", severity: "error" });
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

   const handleSave = async (book) => {
    if (!book) { 
            setSelectedBook(null);
            return;
      }

    try{
      if(selectedBook){
        await actualizar(selectedBook.isbn, book);
        setSnackbar({open: true, message:'Libro actualizado',severity:'success'});
      }else {
        await agregar(book);
        setSnackbar({open: true, message:'Libro agregado',severity:'success'})
      }
      setSelectedBook(null);
      fetchBooks();
    }catch(error){
      console.error('Error al guardar: ', error.message);
      setSnackbar({open: true, message: error.message, severity: "error" });
    }
   };


   const handleDelete = async (isbn)=>{
    try{
      await borrar(isbn);
      fetchBooks();
      setSnackbar({open: true, message: "Libro eliminado ", severity: "success"});
    }catch(error){
      console.error('Error al borrar: ', error.message);
      setSnackbar({open: true, message: error.message, severity: "error"})
    }
   };

   const handleCardClick = (book) => {
        setDetail(book); 
    };

    const handleCloseModal = () => {
        setDetail(null); 
    };

   const handleCloseSnackbar = ()=> {
    setSnackbar({...snackbar, open:false});
   }

  return (
      <Container maxWidth='lg' sx={{mt:4, mb:8, fontFamily: 'Roboto, sans-serif'}}>
        <Typography
          variant="h2"
          textAlign='center'
          gutterBottom
          sx={{
            fontWeight:800,
            color: '#1a237e',
            mb:5
          }}
        >
          <LibraryBooks sx={{fontSize:40, mr:1, verticalAlign:'middle'}}/>
          Catálogo de libros
        </Typography>

        <BookForm 
          selectedBook={selectedBook} 
          onAdd={handleSave}
          onClearSelection={() => setSelectedBook(null)}
        />

        <Box sx={{mt:6}}>
          <BookList
            books={books}
            onEdit={setSelectedBook}
            onDelete={handleDelete}
            onCardClick={handleCardClick}
          />
        </Box>

         <BookDetail
                    book={detail}
                    onClose={handleCloseModal}
                />

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            variant="filled"
            action={
              <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleCloseSnackbar}
              >
                <Close fontSize='small'/>
              </IconButton>

            }
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
  );
};

export default App;