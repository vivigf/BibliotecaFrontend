import React from "react";
import { Typography, Button, Card, CardContent, CardActions} from "@mui/material";
import {Edit, Delete} from '@mui/icons-material';

export default function BookCard({ libro, onEdit, onDelete, onCardClick }) {
  return (
    <Card sx={{height: '100%', display:'flex', flexDirection:'column', border:'1px solid #e0e0e0', transition:'0,3','&:hover':{boxShadow:6}, cursor: 'pointer'}} onClick={() => onCardClick(libro)}>
      <CardContent sx={{flexGrow:1}}>
        <Typography variant="body2" color="text.secondary" sx={{mb:1, fontWeight: 'medium'}}>
          ISBN: {libro.isbn}
        </Typography>
        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: 'primary.dark' }}>
          {libro.titulo}
        </Typography>
        <Typography  variant="subtitle2" color="text.secondary" sx={{ mt: 0.5 }}>
          {libro.editorial}
        </Typography>
      </CardContent>
      <CardActions sx={{justifyContent: 'flex-end', p:1}}>
        <Button
          variant="text"
          size="small"
          onClick={(e) => { e.stopPropagation(); onEdit(); }} 
          startIcon={<Edit/>}
          color="primary"
        >
          Editar
        </Button>
        <Button
          variant="text"
          color="error"
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          startIcon={<Delete/>}
          size="small"
        >
          Borrar
        </Button>
      </CardActions>
    </Card>
  );
};