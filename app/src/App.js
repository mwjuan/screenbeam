import React from 'react';
import { message } from 'antd';
import { Projector } from 'space-controls';

export default function App(props) {
    return (
        <div>
            <h1>App</h1>
            <Projector text='123 name' onClick={()=>message.info('you click Projector')}/>
        </div>
    )
}