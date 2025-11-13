import TextField from '@mui/material/TextField';
import { Button, Box } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';


function Home(){
    const [text, setText] = useState('');
    const [open, setOpen] = useState(false);
    const [msg, setMsg] = useState('')
    const [time, setTime] = useState('0.008');

    const timeCount = (text) => {
        let words = text.trim().split(' ').length
        let minute = words*0.008
        setTime(minute.toFixed(2)) 
    }

    const showAlert = (msg) => {
        setMsg(msg)
        setOpen(true)
    }

    const lowerHandler = () => {
        setText(text.toLowerCase())
        showAlert('Converted to lowercase!')
    }

    const upperHandler = () => {
        setText(text.toUpperCase())
        showAlert('Converted to Uppercase!')
    }

    const handleCopy = () => {
        if (text.trim() !== "") {
            navigator.clipboard.writeText(text);
            showAlert('Copy to clipboard!')
        } else {
            showAlert("Please enter some text first.");
        }
    };

    const spaceHandler = (e) => {
        const newText = text.split(/\s+/).join(" ").trim();
        setText(newText);
        showAlert('Extra space removed!')
    }

    const clearHandler = () => {
        setText('')
        showAlert('Text is cleared!')
    }

    useEffect(() => {
        timeCount(text)
    }, [text])


    return <>

        {/* Alert */}
            {open ?  <Alert style={{marginTop: "3px"}} severity="success" onClose={() => setOpen(false)}> {msg}</Alert> : ''}

        <div style={{margin: "50px"}}>

        {/* text fields */}
            <h1>Enter the text to analyse below</h1>
            <TextField onChange={(e) => setText(e.target.value)}
                placeholder="Enter your text here!"
                value={text}
                multiline
                rows={4} 
                variant="filled"
                fullWidth
            />
            

            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap", 
                    gap: 2,
                    pt: 2,
                    pb: 2       
                }}
                >

                <Button onClick={lowerHandler} variant="contained" sx={{ backgroundColor: grey[600], textTransform: "none", ml: 0 }}>
                    Convert to Lowercase
                </Button>

                <Button onClick={upperHandler} variant="contained"  sx={{ backgroundColor: grey[600], textTransform: "none" }}>
                    Convert to Uppercase
                </Button>

                <Button onClick={handleCopy} variant="contained" sx={{ backgroundColor: grey[600], textTransform: "none" }}>
                    Copy Text
                </Button>

                <Button onClick={clearHandler} variant="contained" sx={{ backgroundColor: grey[600], textTransform: "none" }}>
                    Clear Text
                </Button>

                <Button onClick={spaceHandler} variant="contained" sx={{ backgroundColor: grey[600], textTransform: "none" }}>
                    Remove Extra spaces
                </Button>

            </Box>

        {/* Summary */}
            <div>
                <h1>Your text summary !</h1>
                <p style={{fontSize: "20px"}}>{text.trim().split(' ').length} words and {text.length} characters</p>
                <p style={{fontSize: "20px"}}>{time} minutes needed to read this</p>
            </div>

        {/* Text preview */}
            <div>
                <h1>Your text preview !</h1>
                <p style={{fontSize: "20px"}}>{text == '' ? 'Enter something in the textbox to preview it here': text}</p>
            </div>
        </div>
    </>
}

export default Home;