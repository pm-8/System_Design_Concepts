import net from 'node:net';

// const net = require('net');
const server = net.createServer((socket) => {
    console.log('Client Connected');
    socket.setEncoding('utf-8');
    socket.on('data',(data) => {
        console.log(`Received from client : ${data}`);
        socket.write(`Echo ${data}`);
    });
    socket.on('end',()=>{
        console.log('client disconnected');
    });
    socket.on('error',(err)=>{
        console.error('Socket Error:',err);
    })
    socket.write('Welcome to the TCP Server!\r\n');
});
server.listen(8080,()=>{
    console.log('TCP Server running on port 8080')
})