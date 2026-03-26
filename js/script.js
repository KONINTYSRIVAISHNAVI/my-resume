
$(document).ready(function(){

  /* 1. TOOLTIP INIT */
  $('[data-bs-toggle="tooltip"]').each(function(){ new bootstrap.Tooltip(this,{trigger:'hover'}); });

  /* 2. POPOVER INIT */
  $('[data-bs-toggle="popover"]').each(function(){ new bootstrap.Popover(this,{trigger:'click'}); });

  /* 3. SCROLL ANIMATE PROGRESS BARS */
  function animateBars(){
    $('.progress-bar[data-width]').each(function(){
      var $b=$(this), top=$b.offset().top, win=$(window).scrollTop()+$(window).height();
      if(win>top && $b.css('width')==='0px'){ $b.css('width',$b.data('width')+'%'); }
    });
  }
  $(window).on('scroll',animateBars); animateBars();

  /* 4. SCROLL REVEAL FADE-UP */
  function revealSections(){
    $('.fade-up').each(function(){
      if($(window).scrollTop()+$(window).height()>$(this).offset().top+50){ $(this).addClass('visible'); }
    });
  }
  $(window).on('scroll',revealSections); revealSections();

  /* 5. PROJECT MODAL DATA BIND */
  $('#projModal').on('show.bs.modal',function(e){
    var b=$(e.relatedTarget);
    $('#modalTitle').text(b.data('title')||'Project');
    $('#modalDesc').text(b.data('desc')||'');
    $('#modalIcon').text(b.data('icon')||'🔨');
    var html=(b.data('tech')||'').split(',').map(function(t){ return '<span class="sk-badge sk-v">'+t.trim()+'</span>'; }).join('');
    $('#modalTech').html(html);
  });

  /* 6. SHOW/HIDE SECRET PROJECT */
  $('#revealBtn').on('click',function(){
    var $el=$('#secretReveal');
    if($el.hasClass('d-none')){ $el.removeClass('d-none').hide().fadeIn(400); $(this).html('<i class="bi bi-eye-fill me-1"></i>Hide Preview'); }
    else{ $el.fadeOut(300,function(){ $(this).addClass('d-none'); }); $('#revealBtn').html('<i class="bi bi-eye-slash me-1"></i>Reveal Preview'); }
  });

  /* 7. ACCORDION EXPAND/COLLAPSE ALL */
  $('#expandAll').on('click',function(){ $('#faqAccordion .accordion-collapse').collapse('show'); });
  $('#collapseAll').on('click',function(){ $('#faqAccordion .accordion-collapse').collapse('hide'); });

  /* 8. PASSWORD TOGGLE */
  $('#togglePwd').on('click',function(){
    var $i=$('#pwdInput'),$ic=$('#eyeIcon');
    if($i.attr('type')==='password'){ $i.attr('type','text'); $ic.removeClass('bi-eye').addClass('bi-eye-slash'); }
    else{ $i.attr('type','password'); $ic.removeClass('bi-eye-slash').addClass('bi-eye'); }
  });

  /* 9. FORM VALIDATION */
  $('#submitBtn').on('click',function(){
    var valid=true,emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var name=$('#nameInput').val().trim(), email=$('#emailInput').val().trim(), msg=$('#msgInput').val().trim();
    if(!name){ $('#nameInput').addClass('is-invalid').removeClass('is-valid'); valid=false; } else { $('#nameInput').addClass('is-valid').removeClass('is-invalid'); }
    if(!emailRe.test(email)){ $('#emailInput').addClass('is-invalid').removeClass('is-valid'); valid=false; } else { $('#emailInput').addClass('is-valid').removeClass('is-invalid'); }
    if(!msg){ $('#msgInput').addClass('is-invalid').removeClass('is-valid'); valid=false; } else { $('#msgInput').addClass('is-valid').removeClass('is-invalid'); }
    if(valid){
      $('#formSuccess').fadeIn(300);
      setTimeout(function(){ $('#formSuccess').fadeOut(400); },5500);
      $('#nameInput,#emailInput,#pwdInput,#msgInput').val('').removeClass('is-valid is-invalid');
      $('#purposeSelect').val('');
    }
  });

  /* 10. CLEAR FORM */
  $('#clearBtn').on('click',function(){
    $('input[type=text],input[type=email],input[type=password],textarea').val('').removeClass('is-valid is-invalid');
    $('select').val(''); $('input[type=checkbox]').prop('checked',false); $('#chk1').prop('checked',true); $('input[type=radio]:first').prop('checked',true);
  });

  /* 11. HOVER CARD */
  $('#hoverCard').on('mouseenter',function(){
    $(this).css({background:'rgba(244,63,138,0.2)',borderColor:'var(--rose)'});
    $(this).find('p').text("Great, let's connect! 🌟");
  }).on('mouseleave',function(){
    $(this).css({background:'rgba(244,63,138,0.08)',borderColor:'rgba(244,63,138,0.22)'});
    $(this).find('p').text('Hover over me! 😊');
  });

  /* 12. SCROLL TO TOP */
  $(window).on('scroll',function(){
    if($(this).scrollTop()>400){ $('#scrollTop').css('display','flex'); } else { $('#scrollTop').hide(); }
  });
  $('#scrollTop').on('click',function(){ $('html,body').animate({scrollTop:0},500); });

  /* 13. NAVBAR SHRINK */
  $(window).on('scroll',function(){
    $('#mainNav').css('padding',$(this).scrollTop()>60?'0.25rem 0':'0.6rem 0');
  });

  /* 14. DYNAMIC MODAL VIA JQUERY (double-click secret card) */
  $('#secretCard').on('dblclick',function(){
    $('#modalTitle').text('🧠 AI Chatbot for Students');
    $('#modalDesc').text('An AI-powered chatbot that answers college-related questions using a fine-tuned NLP model. Students can ask about timetables, subjects, placements, and more.');
    $('#modalIcon').text('🧠');
    $('#modalTech').html(['Python','Transformers','Flask','React','NLP'].map(function(t){ return '<span class="sk-badge sk-v">'+t+'</span>'; }).join(''));
    new bootstrap.Modal('#projModal').show();
  });

});
