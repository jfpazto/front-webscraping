import React, { useState, useRef, useEffect } from 'react';
import {
  LexRuntimeV2Client,
  RecognizeTextCommand
} from '@aws-sdk/client-lex-runtime-v2';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-provider-cognito-identity';
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Stack,
  Fade,
  keyframes
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import { FaRobot, FaUserAstronaut } from 'react-icons/fa';
import { RiSignalTowerFill } from 'react-icons/ri';

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(0, 240, 255, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(0, 240, 255, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 240, 255, 0); }
`;

const blink = keyframes`
  50% { opacity: 0; }
`;

const TypingIndicator = () => (
  <Stack direction="row" spacing={0.5} alignItems="center">
    <Box sx={{ animation: `${blink} 1.4s infinite both`, animationDelay: '0.2s' }}>•</Box>
    <Box sx={{ animation: `${blink} 1.4s infinite both`, animationDelay: '0.4s' }}>•</Box>
    <Box sx={{ animation: `${blink} 1.4s infinite both`, animationDelay: '0.6s' }}>•</Box>
  </Stack>
);

const REGION = 'us-east-1';
const IDENTITY_POOL_ID = 'us-east-1:67de52a1-6e6e-4b93-a8cd-50df2a1498fa';
const BOT_ID = 'JH6H3AB3KG';
const BOT_ALIAS_ID = 'TSTALIASID';
const LOCALE_ID = 'es_419';

const lexClient = new LexRuntimeV2Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    identityPoolId: IDENTITY_POOL_ID,
    clientConfig: { region: REGION }
  }),
});

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);
  const [botTyping, setBotTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const initialBotMessage = {
    from: 'bot',
    text: 'Bienvenid@!!!. Soy DataBot, tu asistente personal para tus compras tecnologicas. Dime que producto deseas y lo encontrare por ti. \n\nEjemplo: "Encuéntrame el iPhone más barato".'
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: 'user', text: input }]);
    setBotTyping(true);
    const command = new RecognizeTextCommand({
      botId: BOT_ID,
      botAliasId: BOT_ALIAS_ID,
      localeId: LOCALE_ID,
      sessionId: 'web-user-1',
      text: input,
    });
    setInput('');
    try {
      const response = await lexClient.send(command);
      const botMessages = response.messages?.length
        ? response.messages.map(m => ({ from: 'bot', text: m.content }))
        : [{ from: 'bot', text: '(sin respuesta)' }];
      setMessages(prev => [...prev, ...botMessages]);
    } catch (err) {
      setMessages(prev => [...prev, { from: 'bot', text: 'Lo siento, no he encontrado los datos.' }]);
    }
    setBotTyping(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, botTyping]);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([initialBotMessage]);
    }
  }, [open, messages.length]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Box>
      {!open && (
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 9999,
            width: 64,
            height: 64,
            background: 'linear-gradient(45deg, #00f0ff, #7a00ff)',
            color: '#fff',
            boxShadow: '0 0 20px #00f0ff',
            animation: `${pulse} 2s infinite`,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.1)',
              boxShadow: '0 0 30px #7a00ff',
            },
          }}
        >
          <RiSignalTowerFill size={32} />
        </IconButton>
      )}

      <Fade in={open}>
        <Box
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 10000,
            width: 360,
            maxWidth: '95vw',
          }}
        >
          {open && (
            <Paper
              elevation={12}
              sx={{
                width: 360,
                height: 500,
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px',
                background: 'rgba(10, 15, 44, 0.85)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                color: '#e0e0e0',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ p: 2, borderBottom: '1px solid rgba(0, 240, 255, 0.2)' }}>
                <FaRobot color="#00f0ff" size={24} />
                <Typography variant="h6" sx={{ flex: 1, fontFamily: "'Orbitron', sans-serif", color: '#fff', textShadow: '0 0 5px #00f0ff' }}>
                  DataBot
                </Typography>
                <IconButton size="small" onClick={() => setOpen(false)} sx={{ color: '#00f0ff', '&:hover': { background: 'rgba(0, 240, 255, 0.1)' } }}>
                  <CloseIcon />
                </IconButton>
              </Stack>

              <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
                {messages.map((msg, i) => (
                  <Stack key={i} direction="row" spacing={1} sx={{ my: 1.5, justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
                    {msg.from === 'bot' && <FaRobot color="#00f0ff" size={20} style={{ alignSelf: 'flex-end', flexShrink: 0 }} />}
                    <Box
                      sx={{
                        p: '10px 16px',
                        borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        maxWidth: '85%',
                        background: msg.from === 'user' ? 'linear-gradient(45deg, #00f0ff, #00a1ff)' : 'rgba(45, 55, 100, 0.7)',
                        color: msg.from === 'user' ? '#0a0f2c' : '#fff',
                        fontWeight: msg.from === 'user' ? 600 : 400,
                        border: msg.from === 'bot' ? '1px solid rgba(0, 240, 255, 0.2)' : 'none',
                        wordBreak: 'break-word',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {msg.text}
                    </Box>
                    {msg.from === 'user' && <FaUserAstronaut color="#00f0ff" size={20} style={{ alignSelf: 'flex-end', flexShrink: 0 }} />}
                  </Stack>
                ))}
                {botTyping && (
                  <Stack direction="row" spacing={1} sx={{ my: 1.5, justifyContent: 'flex-start' }}>
                    <FaRobot color="#00f0ff" size={20} style={{ alignSelf: 'flex-end', flexShrink: 0 }} />
                    <Box sx={{ color: '#00f0ff', fontStyle: 'italic' }}>
                      <TypingIndicator />
                    </Box>
                  </Stack>
                )}
                <div ref={messagesEndRef} />
              </Box>

              <Stack direction="row" spacing={1} alignItems="center" sx={{ p: 2, borderTop: '1px solid rgba(0, 240, 255, 0.2)' }}>
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder="Dime qué producto deseas..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      fontFamily: "'Roboto Mono', monospace",
                      borderRadius: '8px',
                      background: 'rgba(0, 0, 0, 0.2)',
                      transition: 'all 0.3s ease',
                      '& fieldset': { borderColor: 'rgba(0, 240, 255, 0.4)' },
                      '&:hover fieldset': { borderColor: 'rgba(0, 240, 255, 0.8)' },
                      '&.Mui-focused fieldset': { borderColor: '#00f0ff', boxShadow: '0 0 10px #00f0ff' },
                    },
                  }}
                />
                <IconButton onClick={sendMessage} sx={{ background: 'linear-gradient(45deg, #00f0ff, #7a00ff)', color: '#fff', borderRadius: '8px', '&:hover': { opacity: 0.9 } }}>
                  <SendIcon />
                </IconButton>
              </Stack>
            </Paper>
          )}
        </Box>
      </Fade>
    </Box>
  );
};

export default ChatBot;