import { 
    Typography, 
    IconButton, 
    Grid,
    Stack,
    Button,
    Paper,
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions,
    Divider
} from "@mui/material";
import { Close } from "@mui/icons-material";

export default function BookDetail({ book, onClose }) {

    if (!book) return null;

    return (
        <Dialog 
            open={!!book} 
            onClose={onClose} 
            maxWidth="sm" 
            fullWidth
            PaperProps={{ sx: { borderRadius: 3 } }}
        >
            <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h5" component="span" sx={{ fontWeight: 'bold' }}>
                    {book.titulo}
                </Typography>
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{ color: 'white' }}
                >
                    <Close />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ p: 3 }}>
                <Stack spacing={2}>
                    <Grid container>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="text.secondary">
                                Editorial
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                {book.editorial}
                            </Typography>
                        </Grid>

                        <Grid item xs={12} sm={6} ml={10}>
                            <Typography variant="subtitle2" color="text.secondary">
                                ISBN
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                {book.isbn}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 1 }} />
                    
                    <Typography variant="h6" color="primary.dark" sx={{ mt: 1 }}>
                        Descripción Completa
                    </Typography>
                    <Paper elevation={1} sx={{ p: 2, bgcolor: 'background.default' }}>
                        <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                            {book.descripcion || "No hay descripción para este libro"}
                        </Typography>
                    </Paper>
                </Stack>
            </DialogContent>
            
            <DialogActions sx={{ p: 2, justifyContent: 'center' }}>
                <Button onClick={onClose} color="primary" variant="contained">
                    Cerrar
                </Button>
            </DialogActions>
        </Dialog>
    );
}