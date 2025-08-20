import { _decorator, Component } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('TestScript')
export class TestScript extends Component {
    
    start() {
        console.log('=== TestScript is working! ===');
        console.log('Canvas node name:', this.node.name);
        console.log('Canvas children count:', this.node.children.length);
    }
}
