import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  TextField,
  IconButton,
  Box,
  Divider
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import { useParams } from 'react-router-dom';

const Chat = () => {
  const { conversationId } = useParams();
  const { user } = useAuth();
  const { socket, joinConversation } = useSocket();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    }
    // eslint-disable-next-line
  }, [conversationId]);

  useEffect(() => {
    if (socket && selectedConversation) {
      joinConversation(selectedConversation._id);

      socket.on('receive-message', (message) => {
        if (message.conversation === selectedConversation._id) {
          setMessages(prev => [...prev, message]);
        }
      });

      return () => {
        socket.off('receive-message');
      };
    }
    // eslint-disable-next-line
  }, [socket, selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchConversations = async () => {
    try {
      const response = await axios.get('/api/chat/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    }
  };

  const loadConversation = async (convId) => {
    try {
      const response = await axios.get(`/api/chat/conversations/${convId}/messages`);
      setMessages(response.data);
      
      const conv = conversations.find(c => c._id === convId);
      setSelectedConversation(conv);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      await axios.post('/api/chat/messages', {
        conversationId: selectedConversation._id,
        content: newMessage
      });

      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const getOtherUser = (conversation) => {
    return conversation.participants.find(p => p._id !== user._id);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4, height: 'calc(100vh - 150px)' }}>
      <Grid container spacing={2} sx={{ height: '100%' }}>
        {/* Conversations List */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ height: '100%', overflow: 'auto' }}>
            <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
              <Typography variant="h6">Conversations</Typography>
            </Box>
            <List>
              {conversations.map((conversation) => {
                const otherUser = getOtherUser(conversation);
                return (
                  <ListItem
                    button
                    key={conversation._id}
                    onClick={() => loadConversation(conversation._id)}
                    selected={selectedConversation?._id === conversation._id}
                  >
                    <ListItemAvatar>
                      <Avatar>
                        {otherUser?.name.charAt(0).toUpperCase()}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={otherUser?.name}
                      secondary={conversation.lastMessage?.content || 'No messages yet'}
                    />
                  </ListItem>
                );
              })}
            </List>
            {conversations.length === 0 && (
              <Box textAlign="center" p={4}>
                <Typography variant="body2" color="text.secondary">
                  No conversations yet. Connect with someone to start chatting!
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Chat Area */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {selectedConversation ? (
              <>
                <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
                  <Typography variant="h6">
                    {getOtherUser(selectedConversation)?.name}
                  </Typography>
                </Box>
                <Divider />
                
                {/* Messages */}
                <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                  {messages.map((message) => (
                    <Box
                      key={message._id}
                      sx={{
                        display: 'flex',
                        justifyContent: message.sender._id === user._id ? 'flex-end' : 'flex-start',
                        mb: 2
                      }}
                    >
                      <Paper
                        elevation={1}
                        sx={{
                          p: 2,
                          maxWidth: '70%',
                          bgcolor: message.sender._id === user._id ? 'primary.light' : 'grey.200'
                        }}
                      >
                        <Typography variant="body2">{message.content}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(message.createdAt).toLocaleTimeString()}
                        </Typography>
                      </Paper>
                    </Box>
                  ))}
                  <div ref={messagesEndRef} />
                </Box>

                {/* Message Input */}
                <Box component="form" onSubmit={handleSendMessage} sx={{ p: 2, bgcolor: 'grey.100' }}>
                  <Box display="flex" gap={1}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <IconButton type="submit" color="primary" disabled={!newMessage.trim()}>
                      <SendIcon />
                    </IconButton>
                  </Box>
                </Box>
              </>
            ) : (
              <Box display="flex" alignItems="center" justifyContent="center" height="100%">
                <Typography variant="body1" color="text.secondary">
                  Select a conversation to start chatting
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Chat;
