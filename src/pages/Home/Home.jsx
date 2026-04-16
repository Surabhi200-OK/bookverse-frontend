import {Container,Typography,Button,Stack} from "@mui/material";
import {Link} from "react-router-dom";

export default function Home(){
    return(
       <Container sx={{mt:8}}>
        <Typography variant="h4" gutterBottom>
            Welcome to BookVerse
        </Typography>

        <Stack direction="row" spacing={2}>
            <Button variant="contained" component={Link} to="/login"> Login </Button>
            <Button variant="outlined" component={Link} to="/register"> Register </Button>
        </Stack>
       </Container> 
    );
}