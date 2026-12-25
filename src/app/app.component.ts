import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
 selector:'app-root', standalone:true, imports:[CommonModule,FormsModule],
 changeDetection: ChangeDetectionStrategy.OnPush,
 template:`
<div class="universe" [class.lit]="light()" [class.finale]="giftOpen()">
 <div class="snow" aria-hidden="true">@for (s of snow; track $index) {<i [style.left.%]="s.x" [style.animationDelay.s]="s.delay" [style.animationDuration.s]="s.time"></i>}</div>
 <header><button class="logo" (click)="restart()">✧ WINTER MAGIC <small>2027</small></button><span class="chapter-number">ГЛАВА {{step()+1}} / 7</span><button class="sound" (click)="sound.set(!sound())" [attr.aria-label]="sound()?'Выключить звуки':'Включить звуки'">{{sound()?'♫':'♪'}}</button></header>
 <nav class="map-route" aria-label="Карта путешествия">@for(label of mapLabels;track $index;let i=$index){<button [class.current]="step()===i" [disabled]="i>unlocked()" (click)="go(i)"><span>{{i%2===0?'♟':'♙'}}</span><small>{{label}}</small></button>}</nav>
 <main>
 @switch(step()){
 @case(0){
  <section class="scene intro">
   <div class="overline">✦ &nbsp; ТЕБЯ ЖДЁТ ПРИКЛЮЧЕНИЕ &nbsp; ✦</div>
   <div class="castle" aria-hidden="true"><div class="towers"><span>♜</span><span>♜</span><span>♜</span><span>♜</span></div><div class="castle-base">✦ &nbsp; ✦ &nbsp; ✦ &nbsp; ✦ &nbsp; ✦</div></div>
   <p class="ornament">✧ ✦ ✧</p><h1>Карта <em>Маши</em><br>и зимних чудес</h1>
   <p class="subtitle">Говорят, под Новый год случаются чудеса.<br>Для тебя приготовлено одно маленькое приключение.</p>
   <button class="primary" (click)="next()">Торжественно клянусь, что замышляю шалость <b>↗</b></button>
   <p class="hint">ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</p>
  </section>
 }
 @case(1){
  <section class="scene">
   <div class="overline">ГЛАВА ПЕРВАЯ · НЕОБЫЧНАЯ ПОЧТА</div>
   <h2>Письмо, которое <em>ждало тебя</em></h2>
   <p class="subtitle">Одна очень ответственная сова доставила его точно по адресу.</p>
   @if(!letterOpen()){
    <div class="owl">🦉</div><button class="envelope" (click)="letterOpen.set(true); ping()" aria-label="Открыть письмо">
    <div class="flap"></div><div class="address">МИСС МАШЕ<small>ДОСТАВИТЬ ЛИЧНО В РУКИ</small></div><div class="seal">H</div></button>
    <p class="hint">✦ Коснись сургучной печати</p>
   } @else {
    <article class="parchment"><div class="crest">✧ H ✧</div><div class="school">ШКОЛА ЧАРОДЕЙСТВА И ВОЛШЕБСТВА</div><hr>
    <p>Дорогая Маша!</p><p>В этом году волшебный мир решил сделать исключение: прислать приглашение не на занятия, а навстречу новогодним чудесам.</p>
    <p>Впереди тебя ждут несколько испытаний, улыбки и одно особенное пожелание.</p><p class="signature">Пусть магия начнётся! ✦</p></article>
    <button class="primary" (click)="next()">Получить волшебную палочку <b>↗</b></button>
   }
  </section>
 }
 @case(2){
  <section class="scene"><div class="overline">ГЛАВА ВТОРАЯ · ЧАРЫ И ЗАКЛИНАНИЯ</div>
   <h2>Немного <em>волшебства</em></h2><p class="subtitle">Тебе досталась настоящая волшебная палочка. Посмотрим, что она умеет?</p>
   <div class="spell-stage" [class.glowing]="light()">
     <div class="glow"></div><div class="secret-wish" [attr.aria-hidden]="!light()">Маша, пусть даже в самые тёмные дни рядом всегда найдётся маленький свет, который подарит тебе улыбку. ✦</div>
     <div class="wand"><i class="wand-tip"></i></div>@if(patronus()){<div class="patronus">✧ ♞ ✧</div>}
     <p class="stage-label">{{patronus()?'Твой Патронус разгоняет любую темноту ✨':light()?'Свет палочки открыл тайное послание.':'Темно… кажется, здесь пригодится Lumos.'}}</p>
   </div>
   <div class="spells"><button (click)="cast('lumos')"><span>✧</span><strong>Lumos</strong><small>Зажечь палочку</small></button>
   <button (click)="cast('nox')"><span>☾</span><strong>Nox</strong><small>Погасить палочку</small></button>
   <button (click)="cast('patronus')"><span>❋</span><strong>Patronus</strong><small>Вызвать защитника</small></button></div>
   @if(revealed()){<button class="primary" (click)="next()">Узнать предсказание <b>↗</b></button>}
  </section>
 }
 @case(3){
  <section class="scene"><div class="overline">ГЛАВА ТРЕТЬЯ · РАСПРЕДЕЛЯЮЩАЯ ШЛЯПА</div><div class="hat">♛</div>
   <h2>Что выберет <em>твоё сердце?</em></h2><p class="subtitle">Шляпа решила не выбирать факультет. У неё есть предсказание на 2027 год.</p>
   @if(choice()===null){
    <p class="question">Выбери приключение, которое тебе ближе:</p>
    <div class="choices">@for(item of options;track item.title;let i=$index){<button (click)="choice.set(i);ping()"><span class="choice-symbol">{{item.symbol}}</span><strong>{{item.title}}</strong><small>{{item.detail}}</small><span class="arrow">↗</span></button>}</div>
   } @else {
    <div class="prediction"><span>✦</span><small>ПРЕДСКАЗАНИЕ ДЛЯ МАШИ</small><p>{{predictions[choice()!]}}</p><div>Самые красивые истории начинаются неожиданно.</div></div>
    <button class="primary" (click)="next()">Следующее испытание <b>↗</b></button>
   }
  </section>
 }
 @case(4){
  <section class="scene"><div class="overline">ГЛАВА ЧЕТВЁРТАЯ · МАЛЕНЬКАЯ ПОГОНЯ</div><h2>Поймай <em>удачу</em></h2>
   <p class="subtitle">Золотой снитч принёс тебе счастливый билет в новый год. Осталось только его поймать!</p>
   <div class="snitch-field">
    @if(!caught()){
      <div class="orbit o1"></div><div class="orbit o2"></div>
      <button class="snitch" [style.left.%]="snitchX()" [style.top.%]="snitchY()" (click)="caught.set(true);ping()" (mouseenter)="moveSnitch()" aria-label="Поймать снитч"><i></i><b>✦</b><i></i></button>
    }@else{<div class="success">✷<h3>Поймала!</h3><p>Пусть в 2027 году удача так же легко оказывается в твоих руках.</p></div>}
   </div>
   @if(caught()){<button class="primary" (click)="next()">Загадать желание <b>↗</b></button>}@else{<p class="hint">Попробуй нажать на снитч ✦</p>}
  </section>
 }
 @case(5){
  <section class="scene"><div class="overline">ГЛАВА ПЯТАЯ · ЗЕРКАЛО ЖЕЛАНИЙ</div>
   <h2>Самое заветное <em>желание</em></h2><p class="subtitle">Даже волшебники верят: желания сбываются, если бережно хранить их в сердце.</p>
   <div class="mirror"><div class="glass">
   @if(!wishSent()){
    <div class="mirror-star">✧</div><p>О чём ты мечтаешь<br>в новом году?</p>
    <textarea maxlength="300" [ngModel]="wish()" (ngModelChange)="wish.set($event)" aria-label="Желание" placeholder="Загадай своё желание…"></textarea>
   }@else{<div class="mirror-star">✦ ✧ ✦</div><p>Желание отправилось<br>навстречу звёздам</p><small>Пусть оно обязательно сбудется!</small>}
   </div></div>
   @if(!wishSent()){<button class="primary" [disabled]="!wish().trim()" (click)="wishSent.set(true);ping()">Отправить желание звёздам <b>✧</b></button>}
   @else{<button class="primary" (click)="next()">Открыть последний подарок <b>↗</b></button>}
   <p class="privacy">Твоё желание останется только у тебя. Оно никуда не отправляется и не сохраняется.</p>
  </section>
 }
 @case(6){
  <section class="scene"><div class="overline">ФИНАЛЬНАЯ ГЛАВА · НОВОГОДНЕЕ ЧУДО</div>
   @if(!giftOpen()){
    <h2>И ещё кое-что <em>для тебя…</em></h2><p class="subtitle">У каждой волшебной истории должен быть счастливый финал.</p>
    <button class="gift" (click)="giftOpen.set(true);ping()" aria-label="Открыть подарок"><span class="gift-lid"></span><span class="gift-box"></span><span class="ribbon"></span><span class="bow">❦</span></button>
    <p class="hint">Нажми на подарок ✦</p>
   }@else{
    <article class="final-card"><div class="ornament">✧ ✦ ✧</div><small>СПЕЦИАЛЬНО ДЛЯ ТЕБЯ</small>
    <h1>С Новым годом,<br><em>Маша!</em></h1><div class="final-divider">✦</div>
    <p>Пусть 2027 год будет для тебя по-настоящему волшебным. Пусть в нём будет много улыбок, неожиданных радостей, тёплых встреч и мечтаний, которые становятся реальностью.</p>
    <p>Пусть рядом всегда будут люди, которые ценят твою искренность, замечают твою улыбку и умеют сделать обычный день чуточку счастливее.</p>
    <p>А если вдруг покажется, что магия бывает только в сказках, просто вспомни: иногда само появление некоторых людей уже немного похоже на чудо.</p>
    <p class="wish-line">Пусть твоя история будет самой красивой. ✨</p><div class="signoff">С теплом и капелькой волшебства ♡</div></article>
    <button class="outline" (click)="restart()">Прожить эту историю снова ↺</button>
   }
  </section>
 }
 }
 </main>
 @if(step()>0){<footer><button (click)="previous()">← Назад</button><span>✧ &nbsp; M A G I C &nbsp; ✧</span><small>{{step()+1}} / 7</small></footer>}
</div>
`,
 styles:[`
:host{display:block;min-height:100vh}.universe{--gold:#e7c78c;position:relative;min-height:100dvh;color:#f8f2e7;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,#172c47,#09142b 45%,#060c1c);transition:background .8s;font-family:'Manrope',Arial,sans-serif}.universe.lit{background:radial-gradient(ellipse at 50% 30%,#443b57,#172747 52%,#081022)}button{cursor:pointer;font:inherit}.snow{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1}.snow i{position:absolute;top:-15px;width:3px;height:3px;border-radius:50%;background:#dfecffb8;animation:fall 12s linear infinite;box-shadow:0 0 7px #fff8}@keyframes fall{to{transform:translate(50px,110vh)}}header{height:80px;padding:0 clamp(18px,6vw,90px);border-bottom:1px solid #e8cc9c27;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:4}.logo{background:none;border:0;color:#ebd39d;letter-spacing:2px;font:600 19px 'Cormorant Garamond',Georgia,serif}.logo small{font:10px Manrope,Arial,sans-serif;letter-spacing:2px;padding-left:9px}.chapter-number{font-size:10px;letter-spacing:3px;color:#c3b28e}.sound{border:1px solid #dcbf8b70;color:#f5dcad;border-radius:50%;background:#fff1;width:36px;height:36px;font-size:19px}.meter{height:2px;background:#ffffff0b;position:relative;z-index:4}.meter div{height:100%;background:#e8c38c;box-shadow:0 0 12px #fff3;transition:width .6s}main{position:relative;z-index:3;max-width:1180px;min-height:calc(100dvh - 140px);padding:20px;margin:auto}.scene{min-height:calc(100dvh - 180px);display:flex;align-items:center;justify-content:center;flex-direction:column;text-align:center;animation:enter .6s ease both}@keyframes enter{from{opacity:0;transform:translateY(17px)}to{opacity:1;transform:translateY(0)}}.overline{font-size:10px;letter-spacing:3px;color:var(--gold);font-weight:700;margin:14px 0 22px}.ornament{color:var(--gold);font-size:20px;letter-spacing:13px;margin:0 0 12px}h1,h2,h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;line-height:1;letter-spacing:-1px;margin:0 0 18px}h1{font-size:clamp(62px,10vw,110px)}h2{font-size:clamp(49px,7vw,80px)}em{color:#f3d9a1;font-weight:400}.subtitle{font-size:clamp(13px,1.4vw,16px);line-height:1.9;max-width:620px;color:#bfc8d6;margin:0 0 30px}.primary,.outline{border:1px solid #ffe6b1;border-radius:3px;padding:17px 25px;min-width:235px;background:linear-gradient(125deg,#d9b677,#f3dba7);color:#182033;font-size:12px;font-weight:700;letter-spacing:1px;transition:transform .2s,box-shadow .2s;box-shadow:0 7px 30px #bd975d33}.primary b{margin-left:17px;font-size:17px}.primary:hover:not(:disabled),.outline:hover{transform:translateY(-3px);box-shadow:0 9px 40px #d5b2765c}.primary:disabled{opacity:.5;cursor:not-allowed}.outline{background:transparent;color:var(--gold)}.hint{color:#a8adbf;font-size:11px;letter-spacing:1.7px;margin:22px 0}.intro{position:relative;padding-top:100px;justify-content:flex-end;padding-bottom:45px}.intro .overline{position:absolute;top:15px}.castle{position:relative;width:min(670px,85vw);height:250px;opacity:.65;filter:drop-shadow(0 10px 24px #000b);margin-bottom:-28px;display:flex;flex-direction:column;justify-content:end;align-items:center}.towers{display:flex;align-items:end;justify-content:space-between;width:90%;height:72%;color:#0a1427;font-family:Georgia,serif;font-size:200px;line-height:1;text-shadow:0 0 20px #f4cd9242}.towers span:nth-child(2){transform:translateY(-25px)}.towers span:nth-child(3){transform:translateY(-44px)}.castle-base{width:93%;height:65px;background:#09172b;clip-path:polygon(0 40%,17% 0,39% 30%,61% 0,86% 30%,100% 10%,100% 100%,0 100%);color:#ffe8a0;text-align:center;padding-top:30px;font-size:19px;letter-spacing:25px;text-shadow:0 0 15px #fbbd50}.intro h1,.intro .subtitle,.intro .primary,.intro .ornament,.intro .hint{position:relative;z-index:2}.owl{font-size:48px;animation:bob 3s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-10px)}}.envelope{position:relative;width:min(430px,83vw);height:260px;overflow:hidden;background:linear-gradient(135deg,#ead4ab,#b99565);border:1px solid #c9a675;box-shadow:0 20px 70px #0009;transition:transform .3s}.envelope:hover{transform:rotate(-1deg) translateY(-4px)}.flap{position:absolute;inset:0 0 auto;height:160px;background:#f1ddba;clip-path:polygon(0 0,100% 0,50% 100%)}.address{position:absolute;top:50%;left:0;right:0;color:#5a412d;font:700 26px 'Cormorant Garamond',serif;letter-spacing:2px}.address small{display:block;font:10px Manrope,sans-serif;letter-spacing:2px;margin-top:8px}.seal{position:absolute;top:49%;left:50%;transform:translate(-50%,0);border-radius:50%;height:58px;width:58px;display:grid;place-items:center;background:radial-gradient(circle,#a53842,#561b29);border:4px double #c56f64;color:#f7d39b;font:34px 'Cormorant Garamond',serif;box-shadow:0 4px 12px #0006}.parchment{max-width:560px;padding:35px clamp(24px,5vw,55px);background:linear-gradient(135deg,#f8ebce,#e7cda0 75%,#c9a879);border:8px solid #ead8b5;color:#4f3924;text-align:left;box-shadow:0 18px 70px #0008;margin:0 0 25px;font-family:'Cormorant Garamond',serif}.crest,.school{text-align:center}.crest{font-size:28px}.school{font-weight:700;letter-spacing:2px}.parchment hr{border:0;border-top:1px solid #9a7b51;margin:15px 0 25px}.parchment p{font-size:23px;line-height:1.35;margin:0 0 17px}.parchment .signature{text-align:right;font-style:italic}.spell-stage{position:relative;height:290px;width:min(680px,100%);border:1px solid #f4d7a833;background:radial-gradient(circle at center,#1d2b45,#071022);overflow:hidden;margin-bottom:18px;transition:background .7s}.spell-stage.glowing{background:radial-gradient(circle at 50% 55%,#6a5641,#253049 60%,#090f22)}.glow{position:absolute;width:340px;height:230px;left:50%;top:10%;transform:translateX(-50%);background:radial-gradient(circle,#ffd47e65,transparent 65%);opacity:0;transition:opacity .7s}.glowing .glow{opacity:1}.candles{position:absolute;bottom:72px;left:15%;right:15%;display:flex;justify-content:space-between;align-items:end}.candle{width:17px;height:57px;background:linear-gradient(90deg,#86735b,#f2e4c9,#948169);position:relative}.candle:nth-child(even){height:75px}.candle i{position:absolute;top:-24px;left:4px;width:10px;height:22px;border-radius:80% 0 80% 80%;transform:rotate(-35deg);background:#ffe5a0;box-shadow:0 0 20px 10px #ffc55a77;opacity:0;transition:opacity .5s}.glowing .candle i{opacity:1}.wand{position:absolute;right:20%;bottom:36px;width:180px;height:10px;background:linear-gradient(#b08756,#3b2518,#aa8156);border-radius:60% 4px 4px 60%;transform:rotate(-25deg);box-shadow:0 5px 10px #0009}.patronus{position:absolute;top:12%;left:50%;transform:translateX(-50%);font-size:75px;color:#d8faff;text-shadow:0 0 35px #7dddff;white-space:nowrap;animation:enter .5s}.stage-label{position:absolute;bottom:10px;left:0;right:0;font-size:12px;color:#dcd0b6;margin:0}.spells{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:0 0 28px}.spells button{background:#121c36d9;border:1px solid #ddc08b66;color:#f0e2c6;min-height:110px;width:155px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;transition:background .2s}.spells button:hover{background:#bd94552c}.spells span{color:var(--gold);font-size:25px}.spells strong{font:24px 'Cormorant Garamond',serif}.spells small{font-size:10px;color:#b8c2ce}.hat{font-size:66px;color:var(--gold);text-shadow:0 0 25px #e6bc7966}.question{font:25px 'Cormorant Garamond',serif;color:#e5cc99}.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:100%;max-width:920px}.choices button{position:relative;min-height:210px;padding:23px 15px;background:linear-gradient(145deg,#17263e,#0c162e);border:1px solid #d6b77a75;color:#f8edda;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;transition:transform .2s,border .2s}.choices button:hover{transform:translateY(-5px);border-color:#ffe3ab}.choice-symbol{font-size:32px;color:var(--gold)}.choices strong{font:25px 'Cormorant Garamond',serif}.choices small{color:#b4bdcb;font-size:11px}.arrow{position:absolute;top:12px;right:15px;color:var(--gold)}.prediction{max-width:600px;padding:34px;border:1px solid #e7c78c66;background:linear-gradient(135deg,#1d2c49,#0b1528);margin-bottom:26px}.prediction>span{display:block;font-size:35px;color:var(--gold)}.prediction small{display:block;color:var(--gold);letter-spacing:2px;margin:15px 0}.prediction p{font:35px/1.2 'Cormorant Garamond',serif}.prediction div{font-size:12px;color:#c8c0b9}.snitch-field{position:relative;width:min(710px,100%);height:320px;background:radial-gradient(ellipse at center,#1e3554,#091226);border:1px solid #d5b78066;overflow:hidden;margin-bottom:15px;display:grid;place-items:center}.orbit{position:absolute;width:480px;height:210px;border:1px solid #dfcd9840;border-radius:50%;transform:rotate(25deg)}.o2{transform:rotate(-25deg)}.snitch{position:absolute;z-index:2;transform:translate(-50%,-50%);border:0;background:transparent;display:flex;align-items:center;transition:left .35s,top .35s;filter:drop-shadow(0 0 17px #e8b950)}.snitch b{display:grid;place-items:center;width:47px;height:47px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#fff5b9,#be8830);border:2px solid #ffe4a3;color:#fff4af;font-size:20px}.snitch i{width:35px;height:30px;background:#fff9de44;border:2px solid #c3d5de;border-radius:90% 2px 90% 12px;transform:rotate(-25deg);animation:wings .3s infinite alternate}.snitch i:last-child{transform:rotate(25deg) scaleX(-1)}@keyframes wings{to{opacity:.45}}.success{color:var(--gold);font-size:74px}.success h3{font-size:52px;margin:0}.success p{max-width:380px;color:#e9dfc9;font:17px/1.6 Manrope,sans-serif}.mirror{width:min(410px,90vw);padding:17px;margin-bottom:25px;border:3px double #f4d79b;border-radius:46% 46% 9px 9px / 18% 18% 9px 9px;background:linear-gradient(135deg,#7c5b2f,#edcf83,#895c2c,#d5aa62);box-shadow:0 20px 65px #0009}.glass{height:315px;border:2px solid #dcb881;border-radius:45% 45% 7px 7px / 18% 18% 7px 7px;background:radial-gradient(ellipse at 45% 45%,#52728f,#172c45 65%,#0a142a);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:25px}.mirror-star{color:#f2d89a;font-size:35px;margin-bottom:18px;text-shadow:0 0 22px #ffe4ab}.glass p{font:28px/1.14 'Cormorant Garamond',serif;color:#f2e4c6}.glass textarea{width:100%;max-width:270px;min-height:85px;resize:none;background:#071328a8;border:1px solid #d7bc8870;padding:12px;color:#fff5e3;font-size:12px}.glass textarea::placeholder{color:#acb8c8}.glass small{font-size:11px;color:#dfc89f}.privacy{font-size:10px;color:#acb6c8;line-height:1.6;margin:14px 0}.gift{position:relative;width:240px;height:270px;border:0;background:transparent;filter:drop-shadow(0 15px 25px #0009);animation:bob 3s infinite}.gift-box{position:absolute;bottom:20px;left:35px;width:170px;height:145px;background:linear-gradient(130deg,#a53b51,#56192d);border:2px solid #c67d80}.gift-lid{position:absolute;bottom:162px;left:24px;width:192px;height:37px;background:linear-gradient(120deg,#c05268,#842743);border:2px solid #d17e86;z-index:2}.ribbon{position:absolute;left:105px;bottom:20px;width:32px;height:177px;background:linear-gradient(90deg,#aa7e36,#ffdfa0,#ab7d35);z-index:3}.bow{position:absolute;bottom:182px;left:85px;color:#f4d390;font-size:70px;z-index:4}.final-card{max-width:720px;padding:clamp(25px,6vw,65px);margin:10px 0 30px;background:linear-gradient(145deg,#1d2943f5,#0e182ef5);border:1px solid #e1c38e;box-shadow:0 0 0 8px #11192f,0 0 0 9px #caa76a88,0 25px 70px #0008}.final-card small{display:block;font-size:10px;letter-spacing:3px;color:var(--gold);margin-bottom:22px}.final-card h1{font-size:clamp(55px,9vw,84px)}.final-divider{color:var(--gold);font-size:24px;margin:23px 0}.final-card>p{font:clamp(19px,2.5vw,23px)/1.34 'Cormorant Garamond',serif;color:#f0e4d7;margin-bottom:20px}.final-card .wish-line{font-style:italic;color:var(--gold);font-size:27px}.signoff{font-size:12px;letter-spacing:1px;border-top:1px solid #e4c28a55;padding-top:21px;color:#dfc48f}footer{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;padding:0 clamp(18px,6vw,90px);height:58px;border-top:1px solid #e4cfaa25;color:#d3bc8d;font-size:10px;letter-spacing:2px}footer button{border:0;background:none;color:#dfc790;font-size:12px;padding:13px 0}footer small{font-size:12px}
@media(max-width:700px){header{height:65px;padding:0 16px}.logo{font-size:16px}.chapter-number{display:none}main{padding:16px;min-height:calc(100dvh - 127px)}.scene{min-height:calc(100dvh - 166px)}.overline{font-size:9px;letter-spacing:1.7px}h2{font-size:clamp(47px,11vw,63px)}.castle{height:170px;width:92vw}.towers{font-size:140px}.castle-base{height:48px;font-size:12px;letter-spacing:13px;padding-top:24px}.intro{padding-top:120px}.intro .overline{top:15px}.intro h1{font-size:clamp(59px,11vw,83px)}.intro .subtitle{font-size:13px}.parchment{padding:23px 20px}.parchment p{font-size:20px}.envelope{height:215px}.flap{height:135px}.address{font-size:20px}.spell-stage{height:250px}.spells{gap:7px}.spells button{width:31%;min-width:90px;min-height:99px}.spells strong{font-size:20px}.spells small{font-size:9px}.choices{grid-template-columns:1fr;gap:10px}.choices button{min-height:91px;display:grid;grid-template-columns:45px 1fr;gap:4px;padding:12px;text-align:left}.choice-symbol{grid-row:span 2}.choices strong{font-size:22px}.choices small{font-size:10px}.prediction p{font-size:28px}.snitch-field{height:270px}.final-card>p{font-size:19px}.final-card{padding:30px 24px}.hint{font-size:10px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
/* Marauder-inspired ink and parchment */
.universe,.universe.lit{--gold:#80512e;color:#412a1c;background:radial-gradient(ellipse at 50% 40%,#f8e9c6 0%,#e9cfa0 65%,#b58a54 100%);isolation:isolate}
.universe:before{content:"";position:fixed;inset:10px;border:3px double #81583299;pointer-events:none;z-index:5;box-shadow:inset 0 0 60px #7b451c35}
.universe:after{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.22;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E")}
header,footer{border-color:#80512e55}.logo,.chapter-number,.sound,footer,footer button{color:#674126}.sound{border-color:#80512e77}.overline,.hint,.privacy,.subtitle{color:#765335}.ornament,em{color:#8e382b}.primary{background:#713c2d;color:#fff0d0;border-color:#51291f;box-shadow:3px 4px 0 #9c754d55}.outline{color:#713c2d;border-color:#713c2d}.snow i{background:#8c5c3544;box-shadow:none}.map-route{position:relative;z-index:4;display:flex;justify-content:center;flex-wrap:wrap;gap:7px;padding:12px 20px;border-bottom:1px dashed #80512e77}.map-route button{position:relative;background:transparent;border:0;color:#7c5134;min-width:76px;padding:3px 6px;display:grid;justify-items:center;gap:3px}.map-route button:not(:last-child):after{content:"···";position:absolute;right:-10px;top:8px;color:#946e47}.map-route button span{font-size:23px;transform:rotate(-18deg)}.map-route button:nth-child(even) span{transform:rotate(18deg)}.map-route button small{font-size:10px}.map-route button.current{color:#9a3025;font-weight:bold;border-bottom:2px solid #9a3025}.map-route button:disabled{opacity:.35}.castle{filter:none;opacity:.9}.towers{color:#765137;text-shadow:2px 2px #b99365}.castle-base{background:#765137;color:#e8c994;text-shadow:none}.choices button,.prediction,.final-card{background:#f4dfb6;color:#4b3020;border-color:#8e6241;box-shadow:inset 0 0 30px #a5794533}.choices small,.prediction div,.final-card>p,.signoff{color:#67452d}.final-card .wish-line{color:#8e382b}.final-card{outline:3px double #8e6241;outline-offset:5px}.question{color:#67452d}.hat{color:#765137;text-shadow:none}.snitch-field{background:radial-gradient(ellipse,#f7e7c2,#d6b17c);border-color:#8e6241}.orbit{border-color:#8e624155}.success p{color:#67452d}.spell-stage{border-color:#8e6241}.spells button{background:#ead0a0;color:#4b3020;border-color:#8e6241}.spells small{color:#765335}.spells button:hover{background:#d7b783}.intro .primary{max-width:90vw}.intro{padding-top:45px}.scene{min-height:calc(100dvh - 240px)}
@media(max-width:700px){.map-route{gap:4px;padding:8px 12px}.map-route button{min-width:62px}.map-route button small{font-size:9px}.map-route button span{font-size:18px}.intro{padding-top:65px}.scene{min-height:calc(100dvh - 245px)}}
/* Envelope layout and wand-tip illumination */
.envelope .address{top:72%;z-index:2;transform:translateY(-15%);padding:0 12px}.envelope .seal{top:48%;z-index:3;transform:translate(-50%,-50%)}.envelope .flap{height:55%}.spell-stage,.spell-stage.glowing{background:#080c16}.spell-stage .wand{right:12%;bottom:58px;width:clamp(115px,30%,210px);transform:rotate(25deg);z-index:3}.wand-tip{position:absolute;left:-4px;top:50%;width:13px;height:13px;border-radius:50%;transform:translate(-50%,-50%);background:transparent;transition:background .4s,box-shadow .4s}.glowing .wand-tip{background:#fff;box-shadow:0 0 10px 5px #fff,0 0 30px 12px #c9e8ff,0 0 75px 22px #b7d7ff88}.spell-stage .glow{left:50%;top:5%;width:100%;height:100%;background:radial-gradient(ellipse at 55% 60%,#b4d7ff44,transparent 65%)}.secret-wish{position:absolute;left:8%;right:8%;top:13%;font:600 clamp(21px,4vw,34px)/1.25 'Cormorant Garamond',Georgia,serif;color:#fff2d4;opacity:0;transition:opacity 1s;z-index:2;text-shadow:0 0 15px #e6d6a966}.glowing .secret-wish{opacity:1}.spell-stage .patronus{top:auto;bottom:40px;font-size:40px;left:22%}.spell-stage .stage-label{font-size:11px;padding:0 8px}.spell-stage{height:320px}@media(max-width:700px){.spell-stage{height:300px}.envelope .address{top:72%}.secret-wish{top:12%;font-size:24px}}

`]
})
export class AppComponent {
 mapLabels=["Вход","Совиная почта","Зал чар","Башня","Поле","Зеркало","Тайная комната"]; unlocked=signal(0); go(i:number){if(i<=this.unlocked()){this.step.set(i);window.scrollTo({top:0,behavior:"smooth"})}} step=signal(0); letterOpen=signal(false); light=signal(false); patronus=signal(false);
 revealed=signal(false); spellsUsed=signal(0); choice=signal<number|null>(null); caught=signal(false);
 snitchX=signal(50); snitchY=signal(50); wish=signal(''); wishSent=signal(false);
 giftOpen=signal(false); sound=signal(false); private audio:AudioContext|null=null;
 snow=Array.from({length:75},(_,i)=>({x:(i*73.37+11)%100,delay:-(i*.63)%14,time:9+(i%7)*1.5}));
 options=[
  {symbol:'✦',title:'Путешествие в неизвестность',detail:'Впереди ждёт что-то удивительное'},
  {symbol:'☾',title:'Уютный вечер у камина',detail:'Тепло и любимые люди рядом'},
  {symbol:'❋',title:'Найти тайный проход',detail:'Любопытство ведёт к открытиям'}];
 predictions=[
  'Тебя ждёт год невероятных открытий. Самые интересные двери откроются, когда ты меньше всего этого ожидаешь.',
  'Этот год подарит тебе столько тёплых моментов, что их хватит, чтобы согреть даже самую снежную зиму.',
  'В 2027-м удача будет на твоей стороне. Особенно когда ты решишься сделать что-нибудь по-настоящему необычное.'
 ];
 next(){this.step.update(n=>Math.min(n+1,6));this.unlocked.update(n=>Math.max(n,this.step()));this.ping();window.scrollTo({top:0,behavior:'smooth'})}
 previous(){this.step.update(n=>Math.max(0,n-1));window.scrollTo({top:0,behavior:'smooth'})}
 restart(){this.unlocked.set(0);this.step.set(0);this.letterOpen.set(false);this.light.set(false);this.patronus.set(false);this.revealed.set(false);this.spellsUsed.set(0);this.choice.set(null);this.caught.set(false);this.snitchX.set(50);this.snitchY.set(50);this.wish.set('');this.wishSent.set(false);this.giftOpen.set(false);window.scrollTo({top:0,behavior:'smooth'})}
 cast(spell:string){if(spell==='nox'){this.light.set(false);this.patronus.set(false)}else{this.light.set(true);this.revealed.set(true);this.patronus.set(spell==='patronus')}this.spellsUsed.update(n=>n+1);this.ping()}
 moveSnitch(){if(!this.caught()){this.snitchX.update(x=>20+(x*17+13)%61);this.snitchY.update(y=>22+(y*11+19)%51)}}
 ping(){if(!this.sound())return;try{this.audio??=new AudioContext();const o=this.audio.createOscillator(),g=this.audio.createGain();o.frequency.value=700;o.type='sine';g.gain.setValueAtTime(.035,this.audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,this.audio.currentTime+.18);o.connect(g).connect(this.audio.destination);o.start();o.stop(this.audio.currentTime+.2)}catch{}}
}