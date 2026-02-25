import react from 'react';
import { Container, TextField, Button, Typography, Stack } from "@mui/material";

function FormCadastro() {
    function validarEmail(email) {
        let erro = false;
        if (email === "") {
            erro = true;
        }
        return erro;
    }

    return (
        <Container sx={{ mt: 4}}>
            <Typography variant="h5">Cadastro de Usuário</Typography>

            <Stack spacing={3} sx={{ mt: 2 }}>
                <TextField label="NomeCompleto"
                 variant="outlined" 
                 fullWidth 
                 />

                 <TextField 
                 label="Email"
                 type="email"
                 error={validarEmail("")}
                 helperText="O e-mail é obrigatório"
                 variant="outlined"
                 fullWidth
                 />

                 <Button variant="contained" size="large">
                    Finalizar Cadastro
                 </Button>
                 </Stack>
        </Container>
    );
}

export default FormCadastro;


            