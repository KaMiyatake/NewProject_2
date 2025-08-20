import { _decorator, Component, Node, Sprite, Label, UITransform, Color, resources, SpriteFrame, Widget, Button, EventHandler } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('GameScene')
export class GameScene extends Component {
    
    // UI要素の参照
    private backgroundNode: Node = null;
    private characterNode: Node = null;
    private textBoxNode: Node = null;
    private characterNameLabel: Label = null;
    private dialogueLabel: Label = null;
    private nextButton: Node = null;
    
    // ゲームデータ
    private currentDialogueIndex = 0;
    private dialogueData = [
        {
            character: "ナレーター",
            text: "美しい海辺の町で、新しい物語が始まろうとしていた。",
            background: "textures/title_bg", // 既存の背景を再利用
            characterImage: null
        },
        {
            character: "主人公",
            text: "今日は良い天気だな。散歩でもしてみよう。",
            background: "textures/title_bg",
            characterImage: null
        },
        {
            character: "謎の少女",
            text: "あの...すみません。道に迷ってしまったんです。",
            background: "textures/title_bg",
            characterImage: null
        },
        {
            character: "主人公",
            text: "どこに行きたいんですか？案内しますよ。",
            background: "textures/title_bg",
            characterImage: null
        }
    ];

    start() {
        console.log('=== Game Scene Started ===');
        this.createGameUI();
        this.displayCurrentDialogue();
    }

    private createGameUI() {
        this.createBackground();
        this.createCharacterArea();
        this.createTextBox();
        this.createNextButton();
        
        console.log('Game UI created');
    }
    
    private createBackground() {
        this.backgroundNode = new Node('GameBackground');
        const sprite = this.backgroundNode.addComponent(Sprite);
        const uiTransform = this.backgroundNode.getComponent(UITransform);
        
        uiTransform.setContentSize(1920, 1080);
        
        // Widget設定
        const widget = this.backgroundNode.addComponent(Widget);
        widget.isAlignTop = true;
        widget.isAlignBottom = true;
        widget.isAlignLeft = true;
        widget.isAlignRight = true;
        widget.top = 0;
        widget.bottom = 0;
        widget.left = 0;
        widget.right = 0;
        widget.alignMode = Widget.AlignMode.ALWAYS;
        
        this.node.addChild(this.backgroundNode);
    }
    
    private createCharacterArea() {
        // キャラクター表示エリア（将来の拡張用）
        this.characterNode = new Node('CharacterArea');
        this.characterNode.setPosition(0, 100, 0);
        this.node.addChild(this.characterNode);
    }
    
    private createTextBox() {
        // テキストボックスの背景
        this.textBoxNode = new Node('TextBox');
        const textBoxSprite = this.textBoxNode.addComponent(Sprite);
        const textBoxTransform = this.textBoxNode.getComponent(UITransform);
        
        // テキストボックスのサイズと位置
        textBoxTransform.setContentSize(1600, 250);
        textBoxSprite.color = new Color(0, 0, 0, 200); // 半透明の黒
        this.textBoxNode.setPosition(0, -350, 0);
        
        // キャラクター名表示
        const nameNode = new Node('CharacterName');
        this.characterNameLabel = nameNode.addComponent(Label);
        this.characterNameLabel.fontSize = 32;
        this.characterNameLabel.color = new Color(255, 255, 100, 255); // 黄色
        nameNode.setPosition(-700, 80, 0);
        this.textBoxNode.addChild(nameNode);
        
        // セリフテキスト表示
        const dialogueNode = new Node('DialogueText');
        this.dialogueLabel = dialogueNode.addComponent(Label);
        this.dialogueLabel.fontSize = 28;
        this.dialogueLabel.color = new Color(255, 255, 255, 255);
        this.dialogueLabel.lineHeight = 35;
        
        // テキストの表示領域設定
        const dialogueTransform = dialogueNode.getComponent(UITransform);
        dialogueTransform.setContentSize(1400, 180);
        dialogueNode.setPosition(-50, -20, 0);
        this.textBoxNode.addChild(dialogueNode);
        
        this.node.addChild(this.textBoxNode);
    }
    
    private createNextButton() {
        this.nextButton = new Node('NextButton');
        const button = this.nextButton.addComponent(Button);
        const uiTransform = this.nextButton.getComponent(UITransform);
        
        // ボタンサイズ
        uiTransform.setContentSize(150, 50);
        
        // ボタン背景
        const sprite = this.nextButton.addComponent(Sprite);
        sprite.color = new Color(100, 150, 255, 180);
        
        // ボタンラベル
        const labelNode = new Node('NextLabel');
        const label = labelNode.addComponent(Label);
        label.string = '次へ';
        label.fontSize = 24;
        label.color = new Color(255, 255, 255, 255);
        
        labelNode.setPosition(0, 0, 0);
        this.nextButton.addChild(labelNode);
        
        // クリックイベント
        const eventHandler = new EventHandler();
        eventHandler.target = this.node;
        eventHandler.component = 'GameScene';
        eventHandler.handler = 'onNextButtonClicked';
        button.clickEvents.push(eventHandler);
        
        // ボタン位置（右下）
        this.nextButton.setPosition(650, -400, 0);
        this.node.addChild(this.nextButton);
    }
    
    private displayCurrentDialogue() {
        if (this.currentDialogueIndex >= this.dialogueData.length) {
            this.showGameEnd();
            return;
        }
        
        const currentData = this.dialogueData[this.currentDialogueIndex];
        
        // キャラクター名表示
        this.characterNameLabel.string = currentData.character;
        
        // セリフ表示
        this.dialogueLabel.string = currentData.text;
        
        // 背景変更
        this.loadBackground(currentData.background);
        
        console.log(`Displaying dialogue ${this.currentDialogueIndex + 1}/${this.dialogueData.length}`);
        console.log(`${currentData.character}: ${currentData.text}`);
    }
    
    private loadBackground(backgroundPath: string) {
        const sprite = this.backgroundNode.getComponent(Sprite);
        
        resources.load(backgroundPath, SpriteFrame, (err, spriteFrame) => {
            if (!err && spriteFrame) {
                sprite.spriteFrame = spriteFrame;
            } else {
                // フォールバック
                sprite.color = new Color(50, 100, 150, 255);
            }
        });
    }
    
    // ========== イベントハンドラー ==========
    
    public onNextButtonClicked() {
        console.log('Next button clicked');
        
        this.currentDialogueIndex++;
        this.displayCurrentDialogue();
    }
    
    private showGameEnd() {
        // ゲーム終了処理
        this.characterNameLabel.string = "システム";
        this.dialogueLabel.string = "デモンストレーションを終了します。タイトルに戻ります。";
        
        // 次へボタンをタイトルに戻るボタンに変更
        const label = this.nextButton.getChildByName('NextLabel').getComponent(Label);
        label.string = 'タイトルへ';
        
        // イベントハンドラーを変更
        const button = this.nextButton.getComponent(Button);
        button.clickEvents[0].handler = 'returnToTitle';
        
        console.log('Game demo completed');
    }
    
    public returnToTitle() {
        console.log('Returning to title...');
        
        // タイトル画面を再作成
        this.node.removeAllChildren();
        
        // App.tsのタイトル画面作成メソッドを呼び出すか、
        // 簡単な方法として親ノード（Canvas）にAppコンポーネントを再実行
        const canvas = this.node.parent;
        if (canvas) {
            const appComponent = canvas.getComponent('App') as any;
            if (appComponent) {
                appComponent.createFullTitleScene();
            }
        }
    }
}
