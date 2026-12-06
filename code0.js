gdjs.easy_32levelCode = {};
gdjs.easy_32levelCode.localVariables = [];
gdjs.easy_32levelCode.idToCallbackMap = new Map();
gdjs.easy_32levelCode.GDGroundObjects1= [];
gdjs.easy_32levelCode.GDGroundObjects2= [];
gdjs.easy_32levelCode.GDGroundObjects3= [];
gdjs.easy_32levelCode.GDBlock_9595LightObjects1= [];
gdjs.easy_32levelCode.GDBlock_9595LightObjects2= [];
gdjs.easy_32levelCode.GDBlock_9595LightObjects3= [];
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects1= [];
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects2= [];
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects3= [];
gdjs.easy_32levelCode.GDQuestionTextObjects1= [];
gdjs.easy_32levelCode.GDQuestionTextObjects2= [];
gdjs.easy_32levelCode.GDQuestionTextObjects3= [];
gdjs.easy_32levelCode.GDanswer_9595inputObjects1= [];
gdjs.easy_32levelCode.GDanswer_9595inputObjects2= [];
gdjs.easy_32levelCode.GDanswer_9595inputObjects3= [];
gdjs.easy_32levelCode.GDquestion_9595boxObjects1= [];
gdjs.easy_32levelCode.GDquestion_9595boxObjects2= [];
gdjs.easy_32levelCode.GDquestion_9595boxObjects3= [];
gdjs.easy_32levelCode.GDTransitionPainterObjects1= [];
gdjs.easy_32levelCode.GDTransitionPainterObjects2= [];
gdjs.easy_32levelCode.GDTransitionPainterObjects3= [];
gdjs.easy_32levelCode.GDcharObjects1= [];
gdjs.easy_32levelCode.GDcharObjects2= [];
gdjs.easy_32levelCode.GDcharObjects3= [];
gdjs.easy_32levelCode.GDQuestionText2Objects1= [];
gdjs.easy_32levelCode.GDQuestionText2Objects2= [];
gdjs.easy_32levelCode.GDQuestionText2Objects3= [];
gdjs.easy_32levelCode.GDQuestionText3Objects1= [];
gdjs.easy_32levelCode.GDQuestionText3Objects2= [];
gdjs.easy_32levelCode.GDQuestionText3Objects3= [];
gdjs.easy_32levelCode.GDgrounddesignObjects1= [];
gdjs.easy_32levelCode.GDgrounddesignObjects2= [];
gdjs.easy_32levelCode.GDgrounddesignObjects3= [];
gdjs.easy_32levelCode.GDheartemptyObjects1= [];
gdjs.easy_32levelCode.GDheartemptyObjects2= [];
gdjs.easy_32levelCode.GDheartemptyObjects3= [];
gdjs.easy_32levelCode.GDlife1Objects1= [];
gdjs.easy_32levelCode.GDlife1Objects2= [];
gdjs.easy_32levelCode.GDlife1Objects3= [];
gdjs.easy_32levelCode.GDlife2Objects1= [];
gdjs.easy_32levelCode.GDlife2Objects2= [];
gdjs.easy_32levelCode.GDlife2Objects3= [];
gdjs.easy_32levelCode.GDlife3Objects1= [];
gdjs.easy_32levelCode.GDlife3Objects2= [];
gdjs.easy_32levelCode.GDlife3Objects3= [];
gdjs.easy_32levelCode.GDlevel_9595boxObjects1= [];
gdjs.easy_32levelCode.GDlevel_9595boxObjects2= [];
gdjs.easy_32levelCode.GDlevel_9595boxObjects3= [];
gdjs.easy_32levelCode.GDretryObjects1= [];
gdjs.easy_32levelCode.GDretryObjects2= [];
gdjs.easy_32levelCode.GDretryObjects3= [];
gdjs.easy_32levelCode.GDlevel_9595clearedObjects1= [];
gdjs.easy_32levelCode.GDlevel_9595clearedObjects2= [];
gdjs.easy_32levelCode.GDlevel_9595clearedObjects3= [];
gdjs.easy_32levelCode.GDlevel_9595failedObjects1= [];
gdjs.easy_32levelCode.GDlevel_9595failedObjects2= [];
gdjs.easy_32levelCode.GDlevel_9595failedObjects3= [];
gdjs.easy_32levelCode.GDstarsObjects1= [];
gdjs.easy_32levelCode.GDstarsObjects2= [];
gdjs.easy_32levelCode.GDstarsObjects3= [];
gdjs.easy_32levelCode.GDstarsemptyObjects1= [];
gdjs.easy_32levelCode.GDstarsemptyObjects2= [];
gdjs.easy_32levelCode.GDstarsemptyObjects3= [];
gdjs.easy_32levelCode.GDgroundaObjects1= [];
gdjs.easy_32levelCode.GDgroundaObjects2= [];
gdjs.easy_32levelCode.GDgroundaObjects3= [];
gdjs.easy_32levelCode.GDbgObjects1= [];
gdjs.easy_32levelCode.GDbgObjects2= [];
gdjs.easy_32levelCode.GDbgObjects3= [];


gdjs.easy_32levelCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("life1"), gdjs.easy_32levelCode.GDlife1Objects2);
{for(var i = 0, len = gdjs.easy_32levelCode.GDlife1Objects2.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlife1Objects2[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "pop-1-angry-birds.mp3", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("life2"), gdjs.easy_32levelCode.GDlife2Objects2);
{for(var i = 0, len = gdjs.easy_32levelCode.GDlife2Objects2.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlife2Objects2[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "pop-1-angry-birds.mp3", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("QuestionText"), gdjs.easy_32levelCode.GDQuestionTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuestionText2"), gdjs.easy_32levelCode.GDQuestionText2Objects1);
gdjs.copyArray(runtimeScene.getObjects("QuestionText3"), gdjs.easy_32levelCode.GDQuestionText3Objects1);
/* Reuse gdjs.easy_32levelCode.GDanswer_9595inputObjects1 */
gdjs.copyArray(runtimeScene.getObjects("level_box"), gdjs.easy_32levelCode.GDlevel_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_cleared"), gdjs.easy_32levelCode.GDlevel_9595clearedObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_failed"), gdjs.easy_32levelCode.GDlevel_9595failedObjects1);
gdjs.copyArray(runtimeScene.getObjects("life3"), gdjs.easy_32levelCode.GDlife3Objects1);
gdjs.copyArray(runtimeScene.getObjects("question_box"), gdjs.easy_32levelCode.GDquestion_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("retry"), gdjs.easy_32levelCode.GDretryObjects1);
gdjs.copyArray(runtimeScene.getObjects("stars"), gdjs.easy_32levelCode.GDstarsObjects1);
gdjs.copyArray(runtimeScene.getObjects("starsempty"), gdjs.easy_32levelCode.GDstarsemptyObjects1);
{for(var i = 0, len = gdjs.easy_32levelCode.GDlife3Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlife3Objects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "pop-1-angry-birds.mp3", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDquestion_9595boxObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDquestion_9595boxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDQuestionTextObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDQuestionTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDQuestionText2Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDQuestionText2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDQuestionText3Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDQuestionText3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i].setDisabled(true);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595boxObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDretryObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDretryObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595failedObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595failedObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDstarsemptyObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDstarsemptyObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDstarsObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDstarsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595clearedObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595clearedObjects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "audio_game_over.mp3", false, 100, 1);
}
}

}


};gdjs.easy_32levelCode.mapOfGDgdjs_9546easy_959532levelCode_9546GDretryObjects1Objects = Hashtable.newFrom({"retry": gdjs.easy_32levelCode.GDretryObjects1});
gdjs.easy_32levelCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionPainter"), gdjs.easy_32levelCode.GDTransitionPainterObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_box"), gdjs.easy_32levelCode.GDlevel_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_cleared"), gdjs.easy_32levelCode.GDlevel_9595clearedObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_failed"), gdjs.easy_32levelCode.GDlevel_9595failedObjects1);
gdjs.copyArray(runtimeScene.getObjects("life1"), gdjs.easy_32levelCode.GDlife1Objects1);
gdjs.copyArray(runtimeScene.getObjects("life2"), gdjs.easy_32levelCode.GDlife2Objects1);
gdjs.copyArray(runtimeScene.getObjects("life3"), gdjs.easy_32levelCode.GDlife3Objects1);
gdjs.copyArray(runtimeScene.getObjects("retry"), gdjs.easy_32levelCode.GDretryObjects1);
gdjs.copyArray(runtimeScene.getObjects("stars"), gdjs.easy_32levelCode.GDstarsObjects1);
gdjs.copyArray(runtimeScene.getObjects("starsempty"), gdjs.easy_32levelCode.GDstarsemptyObjects1);
{for(var i = 0, len = gdjs.easy_32levelCode.GDTransitionPainterObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDTransitionPainterObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.6, "Flash", "Backward", 0, null);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595boxObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595boxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDretryObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDretryObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDstarsObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDstarsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDstarsemptyObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDstarsemptyObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595clearedObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595clearedObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595failedObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595failedObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlife1Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlife1Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlife2Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlife2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlife3Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlife3Objects1[i].hide(false);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "audio_gameplay.mp3", true, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer_input"), gdjs.easy_32levelCode.GDanswer_9595inputObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length;i<l;++i) {
    if ( gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i].isSubmitted() ) {
        isConditionTrue_0 = true;
        gdjs.easy_32levelCode.GDanswer_9595inputObjects1[k] = gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i];
        ++k;
    }
}
gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.toNumber((( gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length === 0 ) ? "" :gdjs.easy_32levelCode.GDanswer_9595inputObjects1[0].getBehavior("Text").getText())) == 24);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Block_Light"), gdjs.easy_32levelCode.GDBlock_9595LightObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuestionText"), gdjs.easy_32levelCode.GDQuestionTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuestionText2"), gdjs.easy_32levelCode.GDQuestionText2Objects1);
gdjs.copyArray(runtimeScene.getObjects("QuestionText3"), gdjs.easy_32levelCode.GDQuestionText3Objects1);
/* Reuse gdjs.easy_32levelCode.GDanswer_9595inputObjects1 */
gdjs.copyArray(runtimeScene.getObjects("char"), gdjs.easy_32levelCode.GDcharObjects1);
gdjs.copyArray(runtimeScene.getObjects("question_box"), gdjs.easy_32levelCode.GDquestion_9595boxObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDquestion_9595boxObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDquestion_9595boxObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDQuestionTextObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDQuestionTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDQuestionText2Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDQuestionText2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDQuestionText3Objects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDQuestionText3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i].setDisabled(true);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.easy_32levelCode.GDcharObjects1.length === 0 ) ? 0 :gdjs.easy_32levelCode.GDcharObjects1[0].getPointX("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber((( gdjs.easy_32levelCode.GDcharObjects1.length === 0 ) ? 0 :gdjs.easy_32levelCode.GDcharObjects1[0].getPointY("")));
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(2 * ((( gdjs.easy_32levelCode.GDBlock_9595LightObjects1.length === 0 ) ? 0 :gdjs.easy_32levelCode.GDBlock_9595LightObjects1[0].getPointY("")) - (( gdjs.easy_32levelCode.GDcharObjects1.length === 0 ) ? 0 :gdjs.easy_32levelCode.GDcharObjects1[0].getPointY("")) - (( gdjs.easy_32levelCode.GDcharObjects1.length === 0 ) ? 0 :gdjs.easy_32levelCode.GDcharObjects1[0].getHeight())) / 9);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(true);
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].setAngle(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setAngularVelocity(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setGravityScale(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setLinearVelocityX(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setLinearVelocityY(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Animation").setAnimationElapsedTime(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("char"), gdjs.easy_32levelCode.GDcharObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(5).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setAngularVelocity(0);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setLinearVelocityX(8 * runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setLinearVelocityY(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() >= 3);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("char"), gdjs.easy_32levelCode.GDcharObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_box"), gdjs.easy_32levelCode.GDlevel_9595boxObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_cleared"), gdjs.easy_32levelCode.GDlevel_9595clearedObjects1);
gdjs.copyArray(runtimeScene.getObjects("level_failed"), gdjs.easy_32levelCode.GDlevel_9595failedObjects1);
gdjs.copyArray(runtimeScene.getObjects("retry"), gdjs.easy_32levelCode.GDretryObjects1);
gdjs.copyArray(runtimeScene.getObjects("stars"), gdjs.easy_32levelCode.GDstarsObjects1);
gdjs.copyArray(runtimeScene.getObjects("starsempty"), gdjs.easy_32levelCode.GDstarsemptyObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(false);
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setGravityScale(1);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setLinearVelocityX(8 * runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDcharObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDcharObjects1[i].getBehavior("Physics2").setLinearVelocityY(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() * 3);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595boxObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595boxObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDretryObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDretryObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595clearedObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595clearedObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDstarsObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDstarsObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDstarsemptyObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDstarsemptyObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.easy_32levelCode.GDlevel_9595failedObjects1.length ;i < len;++i) {
    gdjs.easy_32levelCode.GDlevel_9595failedObjects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "audio_clear_military.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("answer_input"), gdjs.easy_32levelCode.GDanswer_9595inputObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length;i<l;++i) {
    if ( gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i].isSubmitted() ) {
        isConditionTrue_0 = true;
        gdjs.easy_32levelCode.GDanswer_9595inputObjects1[k] = gdjs.easy_32levelCode.GDanswer_9595inputObjects1[i];
        ++k;
    }
}
gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.toNumber((( gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length === 0 ) ? "" :gdjs.easy_32levelCode.GDanswer_9595inputObjects1[0].getBehavior("Text").getText())) != 24);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}

{ //Subevents
gdjs.easy_32levelCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("retry"), gdjs.easy_32levelCode.GDretryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.easy_32levelCode.mapOfGDgdjs_9546easy_959532levelCode_9546GDretryObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "easy level", false);
}
}

}


};

gdjs.easy_32levelCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.easy_32levelCode.GDGroundObjects1.length = 0;
gdjs.easy_32levelCode.GDGroundObjects2.length = 0;
gdjs.easy_32levelCode.GDGroundObjects3.length = 0;
gdjs.easy_32levelCode.GDBlock_9595LightObjects1.length = 0;
gdjs.easy_32levelCode.GDBlock_9595LightObjects2.length = 0;
gdjs.easy_32levelCode.GDBlock_9595LightObjects3.length = 0;
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects1.length = 0;
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects2.length = 0;
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects3.length = 0;
gdjs.easy_32levelCode.GDQuestionTextObjects1.length = 0;
gdjs.easy_32levelCode.GDQuestionTextObjects2.length = 0;
gdjs.easy_32levelCode.GDQuestionTextObjects3.length = 0;
gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length = 0;
gdjs.easy_32levelCode.GDanswer_9595inputObjects2.length = 0;
gdjs.easy_32levelCode.GDanswer_9595inputObjects3.length = 0;
gdjs.easy_32levelCode.GDquestion_9595boxObjects1.length = 0;
gdjs.easy_32levelCode.GDquestion_9595boxObjects2.length = 0;
gdjs.easy_32levelCode.GDquestion_9595boxObjects3.length = 0;
gdjs.easy_32levelCode.GDTransitionPainterObjects1.length = 0;
gdjs.easy_32levelCode.GDTransitionPainterObjects2.length = 0;
gdjs.easy_32levelCode.GDTransitionPainterObjects3.length = 0;
gdjs.easy_32levelCode.GDcharObjects1.length = 0;
gdjs.easy_32levelCode.GDcharObjects2.length = 0;
gdjs.easy_32levelCode.GDcharObjects3.length = 0;
gdjs.easy_32levelCode.GDQuestionText2Objects1.length = 0;
gdjs.easy_32levelCode.GDQuestionText2Objects2.length = 0;
gdjs.easy_32levelCode.GDQuestionText2Objects3.length = 0;
gdjs.easy_32levelCode.GDQuestionText3Objects1.length = 0;
gdjs.easy_32levelCode.GDQuestionText3Objects2.length = 0;
gdjs.easy_32levelCode.GDQuestionText3Objects3.length = 0;
gdjs.easy_32levelCode.GDgrounddesignObjects1.length = 0;
gdjs.easy_32levelCode.GDgrounddesignObjects2.length = 0;
gdjs.easy_32levelCode.GDgrounddesignObjects3.length = 0;
gdjs.easy_32levelCode.GDheartemptyObjects1.length = 0;
gdjs.easy_32levelCode.GDheartemptyObjects2.length = 0;
gdjs.easy_32levelCode.GDheartemptyObjects3.length = 0;
gdjs.easy_32levelCode.GDlife1Objects1.length = 0;
gdjs.easy_32levelCode.GDlife1Objects2.length = 0;
gdjs.easy_32levelCode.GDlife1Objects3.length = 0;
gdjs.easy_32levelCode.GDlife2Objects1.length = 0;
gdjs.easy_32levelCode.GDlife2Objects2.length = 0;
gdjs.easy_32levelCode.GDlife2Objects3.length = 0;
gdjs.easy_32levelCode.GDlife3Objects1.length = 0;
gdjs.easy_32levelCode.GDlife3Objects2.length = 0;
gdjs.easy_32levelCode.GDlife3Objects3.length = 0;
gdjs.easy_32levelCode.GDlevel_9595boxObjects1.length = 0;
gdjs.easy_32levelCode.GDlevel_9595boxObjects2.length = 0;
gdjs.easy_32levelCode.GDlevel_9595boxObjects3.length = 0;
gdjs.easy_32levelCode.GDretryObjects1.length = 0;
gdjs.easy_32levelCode.GDretryObjects2.length = 0;
gdjs.easy_32levelCode.GDretryObjects3.length = 0;
gdjs.easy_32levelCode.GDlevel_9595clearedObjects1.length = 0;
gdjs.easy_32levelCode.GDlevel_9595clearedObjects2.length = 0;
gdjs.easy_32levelCode.GDlevel_9595clearedObjects3.length = 0;
gdjs.easy_32levelCode.GDlevel_9595failedObjects1.length = 0;
gdjs.easy_32levelCode.GDlevel_9595failedObjects2.length = 0;
gdjs.easy_32levelCode.GDlevel_9595failedObjects3.length = 0;
gdjs.easy_32levelCode.GDstarsObjects1.length = 0;
gdjs.easy_32levelCode.GDstarsObjects2.length = 0;
gdjs.easy_32levelCode.GDstarsObjects3.length = 0;
gdjs.easy_32levelCode.GDstarsemptyObjects1.length = 0;
gdjs.easy_32levelCode.GDstarsemptyObjects2.length = 0;
gdjs.easy_32levelCode.GDstarsemptyObjects3.length = 0;
gdjs.easy_32levelCode.GDgroundaObjects1.length = 0;
gdjs.easy_32levelCode.GDgroundaObjects2.length = 0;
gdjs.easy_32levelCode.GDgroundaObjects3.length = 0;
gdjs.easy_32levelCode.GDbgObjects1.length = 0;
gdjs.easy_32levelCode.GDbgObjects2.length = 0;
gdjs.easy_32levelCode.GDbgObjects3.length = 0;

gdjs.easy_32levelCode.eventsList1(runtimeScene);
gdjs.easy_32levelCode.GDGroundObjects1.length = 0;
gdjs.easy_32levelCode.GDGroundObjects2.length = 0;
gdjs.easy_32levelCode.GDGroundObjects3.length = 0;
gdjs.easy_32levelCode.GDBlock_9595LightObjects1.length = 0;
gdjs.easy_32levelCode.GDBlock_9595LightObjects2.length = 0;
gdjs.easy_32levelCode.GDBlock_9595LightObjects3.length = 0;
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects1.length = 0;
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects2.length = 0;
gdjs.easy_32levelCode.GDBlock_9595HeavyObjects3.length = 0;
gdjs.easy_32levelCode.GDQuestionTextObjects1.length = 0;
gdjs.easy_32levelCode.GDQuestionTextObjects2.length = 0;
gdjs.easy_32levelCode.GDQuestionTextObjects3.length = 0;
gdjs.easy_32levelCode.GDanswer_9595inputObjects1.length = 0;
gdjs.easy_32levelCode.GDanswer_9595inputObjects2.length = 0;
gdjs.easy_32levelCode.GDanswer_9595inputObjects3.length = 0;
gdjs.easy_32levelCode.GDquestion_9595boxObjects1.length = 0;
gdjs.easy_32levelCode.GDquestion_9595boxObjects2.length = 0;
gdjs.easy_32levelCode.GDquestion_9595boxObjects3.length = 0;
gdjs.easy_32levelCode.GDTransitionPainterObjects1.length = 0;
gdjs.easy_32levelCode.GDTransitionPainterObjects2.length = 0;
gdjs.easy_32levelCode.GDTransitionPainterObjects3.length = 0;
gdjs.easy_32levelCode.GDcharObjects1.length = 0;
gdjs.easy_32levelCode.GDcharObjects2.length = 0;
gdjs.easy_32levelCode.GDcharObjects3.length = 0;
gdjs.easy_32levelCode.GDQuestionText2Objects1.length = 0;
gdjs.easy_32levelCode.GDQuestionText2Objects2.length = 0;
gdjs.easy_32levelCode.GDQuestionText2Objects3.length = 0;
gdjs.easy_32levelCode.GDQuestionText3Objects1.length = 0;
gdjs.easy_32levelCode.GDQuestionText3Objects2.length = 0;
gdjs.easy_32levelCode.GDQuestionText3Objects3.length = 0;
gdjs.easy_32levelCode.GDgrounddesignObjects1.length = 0;
gdjs.easy_32levelCode.GDgrounddesignObjects2.length = 0;
gdjs.easy_32levelCode.GDgrounddesignObjects3.length = 0;
gdjs.easy_32levelCode.GDheartemptyObjects1.length = 0;
gdjs.easy_32levelCode.GDheartemptyObjects2.length = 0;
gdjs.easy_32levelCode.GDheartemptyObjects3.length = 0;
gdjs.easy_32levelCode.GDlife1Objects1.length = 0;
gdjs.easy_32levelCode.GDlife1Objects2.length = 0;
gdjs.easy_32levelCode.GDlife1Objects3.length = 0;
gdjs.easy_32levelCode.GDlife2Objects1.length = 0;
gdjs.easy_32levelCode.GDlife2Objects2.length = 0;
gdjs.easy_32levelCode.GDlife2Objects3.length = 0;
gdjs.easy_32levelCode.GDlife3Objects1.length = 0;
gdjs.easy_32levelCode.GDlife3Objects2.length = 0;
gdjs.easy_32levelCode.GDlife3Objects3.length = 0;
gdjs.easy_32levelCode.GDlevel_9595boxObjects1.length = 0;
gdjs.easy_32levelCode.GDlevel_9595boxObjects2.length = 0;
gdjs.easy_32levelCode.GDlevel_9595boxObjects3.length = 0;
gdjs.easy_32levelCode.GDretryObjects1.length = 0;
gdjs.easy_32levelCode.GDretryObjects2.length = 0;
gdjs.easy_32levelCode.GDretryObjects3.length = 0;
gdjs.easy_32levelCode.GDlevel_9595clearedObjects1.length = 0;
gdjs.easy_32levelCode.GDlevel_9595clearedObjects2.length = 0;
gdjs.easy_32levelCode.GDlevel_9595clearedObjects3.length = 0;
gdjs.easy_32levelCode.GDlevel_9595failedObjects1.length = 0;
gdjs.easy_32levelCode.GDlevel_9595failedObjects2.length = 0;
gdjs.easy_32levelCode.GDlevel_9595failedObjects3.length = 0;
gdjs.easy_32levelCode.GDstarsObjects1.length = 0;
gdjs.easy_32levelCode.GDstarsObjects2.length = 0;
gdjs.easy_32levelCode.GDstarsObjects3.length = 0;
gdjs.easy_32levelCode.GDstarsemptyObjects1.length = 0;
gdjs.easy_32levelCode.GDstarsemptyObjects2.length = 0;
gdjs.easy_32levelCode.GDstarsemptyObjects3.length = 0;
gdjs.easy_32levelCode.GDgroundaObjects1.length = 0;
gdjs.easy_32levelCode.GDgroundaObjects2.length = 0;
gdjs.easy_32levelCode.GDgroundaObjects3.length = 0;
gdjs.easy_32levelCode.GDbgObjects1.length = 0;
gdjs.easy_32levelCode.GDbgObjects2.length = 0;
gdjs.easy_32levelCode.GDbgObjects3.length = 0;


return;

}

gdjs['easy_32levelCode'] = gdjs.easy_32levelCode;
