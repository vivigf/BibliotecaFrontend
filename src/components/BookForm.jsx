import React, { useState, useEffect } from "react";
import { Typography,Button, Stack, TextField, Grid, Box, Paper} from "@mui/material";
import { Book, Edit, Close } from '@mui/icons-material';


export default function BookForm({selectedBook,onAdd, onClearSelection}){
    const [titulo, setTitulo] = useState("");
    const [editorial, setEditorial] = useState("");
    const [isbn, setIsbn] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const isEditing = !!selectedBook;

useEffect(() => {
        if (selectedBook) {
            setTitulo(selectedBook.titulo);
            setEditorial(selectedBook.editorial);
            setIsbn(selectedBook.isbn);
            setDescripcion(selectedBook.descripcion); 
        } else {
            setTitulo("");
            setEditorial("");
            setIsbn("");
            setDescripcion(""); 
        }
    }, [selectedBook]);

  const handleSubmit = async(e) => {
    e.preventDefault();
    const bookData = { titulo, editorial, isbn: selectedBook ? selectedBook.isbn : isbn, descripcion };

    try {
          await onAdd(bookData); 
            
            if (!isEditing) {
                setTitulo("");
                setEditorial("");
                setIsbn("");
                setDescripcion('');
            }
        } catch (error) {
            console.error("Error al enviar el formulario:", error);
        }
  };

  const handleClear = () => {
        onClearSelection(); 
    };

return(
    <Paper elevation={3} sx={{p:4, mb:5, borderRadius:2}}>
      <Typography variant="h5" gutterBottom sx={{display:'flex', alignItems:'center', mb:3}}>
        {isEditing ? 'Editar libro' : 'Agregar libro'}
      </Typography>
      <Box component='form' onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              label='Titulo'
              value={titulo}
              onChange={(e)=>setTitulo(e.target.value)}
              required
              fullWidth
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label='Editorial'
              value={editorial}
              onChange={(e)=>setEditorial(e.target.value)}
              required
              fullWidth
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label='ISBN'
              value={isbn}
              onChange={(e)=>setIsbn(e.target.value)}
              required
              fullWidth
              variant="outlined"
              disabled={!!selectedBook}
              helperText={selectedBook ? 'El ISBN no se puede cambiar' : ''}
            />
          </Grid>
          <Grid item xs={12}>
                         <TextField
                            label='Descripción'
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            fullWidth
                            variant="outlined"
                            multiline
                            rows={3}
                            required 
                        />
                    </Grid>
        </Grid>
        <Stack direction='row' spacing={2} sx={{mt:3, justifyContent:'flex-end'}}>
          {selectedBook && (
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleClear}
              startIcon={<Close/>}
            >
              Cancelar
            </Button>
          )}
          <Button
          type="submit"
          variant="contained"
          color="primary"
          startIcon={selectedBook ? <Edit/> : <Book/>}
          >
            {selectedBook ? 'Guardar' : 'Agregar'}
          </Button>
        </Stack>
      </Box>
    </Paper>
);

};
