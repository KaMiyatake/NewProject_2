import { _decorator, Component, Node, Sprite, Label, UITransform, Color, Button, EventHandler, Vec3, resources, SpriteFrame, Widget } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('App')
export class App extends Component {
    
    start() {
        console.log('=== Visual Novel App Started ===');
        this.createFullTitleScene();
    }

    private createFullTitleScene() {
        this.createBackground();
        this.createTitle();
        this.createAllMenuButtons();
    }
    
    private createBackground() {
        const bgNode = new Node('Background');
        const sprite = bgNode.addComponent(Sprite);
        const uiTransform = bgNode.getComponent(UITransform);
        
        // 画面全体をカバーするサイズ設定
        uiTransform.setContentSize(1920, 1080);
        
        // Widgetで画面全体に配置
        const widget = bgNode.addComponent(Widget);
        widget.isAlignTop = true;
        widget.isAlignBottom = true;
        widget.isAlignLeft = true;
        widget.isAlignRight = true;
        widget.top = 0;
        widget.bottom = 0;
        widget.left = 0;
        widget.right = 0;
        widget.alignMode = Widget.AlignMode.ALWAYS;
        
        // 背景画像の読み込み
        resources.load('textures/title_bg/spriteFrame', SpriteFrame, (err, spriteFrame) => {
            if (!err && spriteFrame) {
                sprite.spriteFrame = spriteFrame;
                console.log('Background image loaded successfully');
            } else {
                console.log('Background image not found, using fallback color');
                // 画像が見つからない場合のフォールバック
                sprite.color = new Color(40, 70, 130, 255);
            }
        });
        
        this.node.addChild(bgNode);
    }
    
    private createTitle() {
        const titleNode = new Node('Title');
        const label = titleNode.addComponent(Label);
        
        label.string = 'My Visual Novel';
        label.fontSize = 72;
        label.color = new Color(255, 255, 255, 255);
        titleNode.setPosition(0, 250, 0);
        
        this.node.addChild(titleNode);
    }
    
    private createAllMenuButtons() {
        const buttonContainer = new Node('ButtonContainer');
        buttonContainer.setPosition(0, 50, 0);
        
        const buttons = [
            { text: 'New Game', handler: 'onNewGameClicked', y: 50 },
            { text: 'Continue', handler: 'onContinueClicked', y: 0 },
            { text: 'Settings', handler: 'onSettingsClicked', y: -50 },
            { text: 'Gallery', handler: 'onGalleryClicked', y: -100 },
            { text: 'Exit', handler: 'onExitClicked', y: -150 }
        ];
        
        buttons.forEach(buttonConfig => {
            const button = this.createMenuButton(
                buttonConfig.text, 
                buttonConfig.handler, 
                new Vec3(0, buttonConfig.y, 0)
            );
            buttonContainer.addChild(button);
        });
        
        this.node.addChild(buttonContainer);
    }
    
    private createMenuButton(text: string, handlerName: string, position: Vec3): Node {
        const buttonNode = new Node(`Button_${text}`);
        const button = buttonNode.addComponent(Button);
        const uiTransform = buttonNode.getComponent(UITransform);
        
        uiTransform.setContentSize(280, 55);
        
        const sprite = buttonNode.addComponent(Sprite);
        sprite.color = new Color(50, 50, 50, 180);
        
        const labelNode = new Node('ButtonLabel');
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.fontSize = 32;
        label.color = new Color(255, 255, 255, 255);
        
        labelNode.setPosition(0, 0, 0);
        buttonNode.addChild(labelNode);
        
        const eventHandler = new EventHandler();
        eventHandler.target = this.node;
        eventHandler.component = 'App';
        eventHandler.handler = handlerName;
        button.clickEvents.push(eventHandler);
        
        button.transition = Button.Transition.COLOR;
        button.normalColor = new Color(255, 255, 255, 255);
        button.pressedColor = new Color(200, 200, 200, 255);
        button.hoverColor = new Color(240, 240, 240, 255);
        
        buttonNode.setPosition(position);
        return buttonNode;
    }
    
    // ========== ボタンイベントハンドラー ==========
    
    public onNewGameClicked() {
        console.log('🎮 New Game - Starting transition');
        this.showStatusMessage('ゲームを開始します...', new Color(0, 255, 0, 255));
        
        // ゲーム画面に遷移
        this.startGameTransition();
    }
    
    private startGameTransition() {
        console.log('=== Game Transition Start ===');
        
        try {
            // 現在のUI要素を非表示
            this.hideMenuElements();
            
            // ゲーム画面作成
            this.createGameScreen();
            
            console.log('=== Game Transition Complete ===');
        } catch (error) {
            console.log('❌ Game transition error:', error);
        }
    }
    
    private hideMenuElements() {
        console.log('Hiding menu elements...');
        
        const elementsToHide = ['Title', 'ButtonContainer', 'StatusMessage'];
        
        elementsToHide.forEach(elementName => {
            const element = this.node.getChildByName(elementName);
            if (element && element.isValid) {
                element.active = false;
                console.log(`Hidden: ${elementName}`);
            }
        });
    }
    
    private createGameScreen() {
        console.log('Creating game screen...');
        
        // 背景が存在することを確認し、必要に応じて再作成
        this.ensureGameBackground();
        
        // ゲーム画面タイトル
        const gameTitle = new Node('GameTitle');
        const titleLabel = gameTitle.addComponent(Label);
        titleLabel.string = 'ビジュアルノベル - Chapter 1';
        titleLabel.fontSize = 48;
        titleLabel.color = new Color(255, 255, 255, 255);
        gameTitle.setPosition(0, 300, 0);
        this.node.addChild(gameTitle);
        
        // テキストボックス作成
        this.createTextBox();
        
        // コントロールボタン作成
        this.createGameControls();
        
        console.log('✅ Game screen created');
    }
    
    private ensureGameBackground() {
        console.log('Ensuring game background...');
        
        // 既存の背景を確認
        let bgNode = this.node.getChildByName('Background');
        
        if (!bgNode || !bgNode.isValid) {
            console.log('Background not found, creating new one...');
            this.createBackground();
        } else {
            console.log('Background exists, making sure it\'s visible...');
            bgNode.active = true;
            bgNode.setSiblingIndex(0); // 最背面に
            
            // ゲーム画面でも同じ背景画像を使用
            const sprite = bgNode.getComponent(Sprite);
            if (sprite && !sprite.spriteFrame) {
                resources.load('textures/title_bg/spriteFrame', SpriteFrame, (err, spriteFrame) => {
                    if (!err && spriteFrame) {
                        sprite.spriteFrame = spriteFrame;
                        console.log('Game screen background image loaded');
                    }
                });
            }
        }
    }
    
    private createTextBox() {
        // テキストボックス背景
        const textBoxNode = new Node('TextBox');
        const textBoxSprite = textBoxNode.addComponent(Sprite);
        const textBoxTransform = textBoxNode.getComponent(UITransform);
        
        textBoxTransform.setContentSize(1500, 220);
        textBoxSprite.color = new Color(0, 0, 0, 200);
        textBoxNode.setPosition(0, -250, 0);
        
        // キャラクター名
        const nameNode = new Node('CharacterName');
        const nameLabel = nameNode.addComponent(Label);
        nameLabel.string = '主人公';
        nameLabel.fontSize = 28;
        nameLabel.color = new Color(255, 255, 100, 255);
        nameNode.setPosition(-600, 70, 0);
        textBoxNode.addChild(nameNode);
        
        // セリフテキスト
        const dialogueNode = new Node('DialogueText');
        const dialogueLabel = dialogueNode.addComponent(Label);
        dialogueLabel.string = 'こんにちは！これはビジュアルノベルのサンプルです。\n美しい背景と共に物語が進んでいきます。';
        dialogueLabel.fontSize = 24;
        dialogueLabel.color = new Color(255, 255, 255, 255);
        dialogueLabel.lineHeight = 32;
        
        const dialogueTransform = dialogueNode.getComponent(UITransform);
        dialogueTransform.setContentSize(1300, 120);
        dialogueNode.setPosition(0, -10, 0);
        textBoxNode.addChild(dialogueNode);
        
        this.node.addChild(textBoxNode);
        console.log('✅ Text box created');
    }
    
    private createGameControls() {
        // 次へボタン
        const nextButton = new Node('NextButton');
        const nextButtonComp = nextButton.addComponent(Button);
        const nextTransform = nextButton.getComponent(UITransform);
        
        nextTransform.setContentSize(120, 50);
        
        const nextSprite = nextButton.addComponent(Sprite);
        nextSprite.color = new Color(100, 150, 255, 200);
        
        const nextLabel = new Node('NextLabel');
        const nextLabelComp = nextLabel.addComponent(Label);
        nextLabelComp.string = '次へ';
        nextLabelComp.fontSize = 20;
        nextLabelComp.color = new Color(255, 255, 255, 255);
        nextLabel.setPosition(0, 0, 0);
        nextButton.addChild(nextLabel);
        
        const nextEventHandler = new EventHandler();
        nextEventHandler.target = this.node;
        nextEventHandler.component = 'App';
        nextEventHandler.handler = 'onNextDialogue';
        nextButtonComp.clickEvents.push(nextEventHandler);
        
        nextButton.setPosition(500, -350, 0);
        this.node.addChild(nextButton);
        
        // タイトルに戻るボタン
        const backButton = new Node('BackToTitleButton');
        const backButtonComp = backButton.addComponent(Button);
        const backTransform = backButton.getComponent(UITransform);
        
        backTransform.setContentSize(150, 50);
        
        const backSprite = backButton.addComponent(Sprite);
        backSprite.color = new Color(200, 100, 100, 200);
        
        const backLabel = new Node('BackLabel');
        const backLabelComp = backLabel.addComponent(Label);
        backLabelComp.string = 'タイトルへ';
        backLabelComp.fontSize = 18;
        backLabelComp.color = new Color(255, 255, 255, 255);
        backLabel.setPosition(0, 0, 0);
        backButton.addChild(backLabel);
        
        const backEventHandler = new EventHandler();
        backEventHandler.target = this.node;
        backEventHandler.component = 'App';
        backEventHandler.handler = 'returnToTitle';
        backButtonComp.clickEvents.push(backEventHandler);
        
        backButton.setPosition(-500, -350, 0);
        this.node.addChild(backButton);
        
        console.log('✅ Game controls created');
    }
    
    public onNextDialogue() {
        console.log('📖 Next dialogue clicked');
        
        // セリフを変更（サンプル）
        const dialogueNode = this.node.getChildByName('TextBox')?.getChildByName('DialogueText');
        if (dialogueNode) {
            const dialogueLabel = dialogueNode.getComponent(Label);
            if (dialogueLabel) {
                const sampleDialogues = [
                    'こんにちは！これはビジュアルノベルのサンプルです。\n美しい背景と共に物語が進んでいきます。',
                    '今日はとても良い天気ですね。\n散歩でもしてみましょうか？',
                    '向こう側に見える海がとても美しいです。\nきっと素敵な冒険が待っているでしょう。',
                    '物語はまだ始まったばかりです。\nこれからどんな展開が待っているのでしょうか？',
                    'ビジュアルノベルでは、選択肢や分岐なども\n実装することができます。',
                    'キャラクター画像や背景の切り替えも\n簡単に追加できるでしょう。'
                ];
                
                const randomIndex = Math.floor(Math.random() * sampleDialogues.length);
                dialogueLabel.string = sampleDialogues[randomIndex];
                
                // キャラクター名もランダムに変更
                const nameNode = this.node.getChildByName('TextBox')?.getChildByName('CharacterName');
                if (nameNode) {
                    const nameLabel = nameNode.getComponent(Label);
                    const characters = ['主人公', 'ナレーター', '少女', '村人', '冒険者'];
                    const randomName = characters[Math.floor(Math.random() * characters.length)];
                    nameLabel.string = randomName;
                }
            }
        }
        
        this.showStatusMessage('次のセリフを表示しました', new Color(0, 200, 255, 255));
    }
    
    public returnToTitle() {
        console.log('🏠 Returning to title screen');
        
        try {
            // ゲーム画面要素を削除
            const gameElements = ['GameTitle', 'TextBox', 'NextButton', 'BackToTitleButton', 'StatusMessage'];
            
            gameElements.forEach(elementName => {
                const element = this.node.getChildByName(elementName);
                if (element && element.isValid) {
                    element.destroy();
                    console.log(`Removed: ${elementName}`);
                }
            });
            
            // メニュー要素を再表示
            const menuElements = ['Title', 'ButtonContainer'];
            menuElements.forEach(elementName => {
                const element = this.node.getChildByName(elementName);
                if (element && element.isValid) {
                    element.active = true;
                    console.log(`Restored: ${elementName}`);
                }
            });
            
            console.log('✅ Successfully returned to title');
            
        } catch (error) {
            console.log('❌ Error returning to title:', error);
            // エラーの場合は完全に再作成
            this.node.removeAllChildren();
            this.createFullTitleScene();
        }
    }
    
    public onContinueClicked() {
        this.showStatusMessage('セーブデータを読み込み中...', new Color(0, 200, 255, 255));
    }
    
    public onSettingsClicked() {
        this.showStatusMessage('設定画面を開きます...', new Color(255, 200, 0, 255));
    }
    
    public onGalleryClicked() {
        this.showStatusMessage('ギャラリーを開きます...', new Color(255, 100, 255, 255));
    }
    
    public onExitClicked() {
        this.showStatusMessage('ゲームを終了します...', new Color(255, 100, 100, 255));
    }
    
    private showStatusMessage(message: string, color: Color) {
        const existingMsg = this.node.getChildByName('StatusMessage');
        if (existingMsg) {
            existingMsg.destroy();
        }
        
        const msgNode = new Node('StatusMessage');
        const label = msgNode.addComponent(Label);
        
        label.string = message;
        label.fontSize = 28;
        label.color = color;
        
        msgNode.setPosition(0, -400, 0);
        this.node.addChild(msgNode);
        
        setTimeout(() => {
            if (msgNode && msgNode.isValid) {
                msgNode.destroy();
            }
        }, 3000);
    }
}
