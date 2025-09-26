import express from 'express';
import cors from 'cors';
import crypto from 'crypto';

const app = express();
const PORT = 3001;
app.use(cors());
app.use(express.json());
const SECRET_KEY = crypto.randomBytes(32).toString('hex'); // Genera una clave de 32 bytes

console.log('Clave secreta generada:', SECRET_KEY);
console.log('Longitud de la clave:', SECRET_KEY.length);

function encrypt(text) {
    try {
        console.log('Encriptando texto:', text);
        
        const iv = crypto.randomBytes(16);
        console.log('IV generado:', iv.toString('hex'));
        
        const key = Buffer.from(SECRET_KEY.slice(0, 32), 'utf8');
        console.log('Clave usada (hex):', key.toString('hex'));
        
        const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
        let encrypted = cipher.update(text, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        
        const result = iv.toString('hex') + ':' + encrypted;
        console.log('Resultado encriptado:', result);
        
        return result;
    } catch (error) {
        console.error('Error detallado en encrypt:', error);
        throw error;
    }
}

function decrypt(text) {
    try {
        console.log('Desencriptando texto:', text);
        
        const parts = text.split(':');
        if (parts.length !== 2) {
            throw new Error('Formato de texto encriptado inválido');
        }
        
        const iv = Buffer.from(parts[0], 'hex');
        const encrypted = parts[1];
        const key = Buffer.from(SECRET_KEY.slice(0, 32), 'utf8');
        
        const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
        let decrypted = decipher.update(encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        
        console.log('Resultado desencriptado:', decrypted);
        return decrypted;
    } catch (error) {
        console.error('Error detallado en decrypt:', error);
        throw error;
    }
}

app.post('/encrypt', (req, res) => {
    try {
        console.log('📨 Solicitud de encriptación recibida:', req.body);
        
        const { mensaje } = req.body;
        
        if (!mensaje) {
            return res.status(400).json({ error: 'El campo "mensaje" es requerido' });
        }

        const mensajeCifrado = encrypt(mensaje);
        
        console.log('✅ Mensaje encriptado exitosamente');
        
        res.json({
            "mensaje-cifrado": mensajeCifrado
        });
    } catch (error) {
        console.error('❌ Error en /encrypt:', error.message);
        res.status(500).json({ 
            error: 'Error al encriptar el mensaje',
            details: error.message 
        });
    }
});

app.post('/decrypt', (req, res) => {
    try {
        console.log('📨 Solicitud de desencriptación recibida:', req.body);
        
        const { mensaje } = req.body;
        
        if (!mensaje) {
            return res.status(400).json({ error: 'El campo "mensaje" es requerido' });
        }

        const mensajeDecifrado = decrypt(mensaje);
        
        console.log('✅ Mensaje desencriptado exitosamente');
        
        res.json({
            "mensaje-decifrado": mensajeDecifrado
        });
    } catch (error) {
        console.error('❌ Error en /decrypt:', error.message);
        res.status(500).json({ 
            error: 'Error al desencriptar el mensaje',
            details: error.message 
        });
    }
});

// Ruta de salud
app.get('/health', (req, res) => {
    res.json({ 
        status: 'Server is running!', 
        timestamp: new Date().toISOString(),
        keyLength: SECRET_KEY.length
    });
});

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});