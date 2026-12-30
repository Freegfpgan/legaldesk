(function(){
  function cleanUI(){
    // 1. Remove Voice / Suno / Mic buttons
    ['v31Fab','v3SpeakBtn','v31AdBtn'].forEach(function(id){
      var el = document.getElementById(id);
      if(el) el.remove();
    });
    document.querySelectorAll('.v31-mic').forEach(function(el){ el.remove(); });
    document.querySelectorAll('.v3-float, .v31-float').forEach(function(el){ el.remove(); });
    document.querySelectorAll('button').forEach(function(b){
      var t = (b.innerText || '');
      if(t.indexOf('Suno') !== -1 || t.indexOf('सुनो') !== -1 || t.indexOf('बोलें') !== -1 || t.indexOf('बोलकर') !== -1){
        b.remove();
      }
    });

    // 2. Remove "Is Tool Ko Share Karein" card
    document.querySelectorAll('button').forEach(function(b){
      var t = (b.innerText || '');
      var oc = (b.getAttribute('onclick') || '');
      if(t.indexOf('Is Tool Ko Share') !== -1 || oc.indexOf('shareApp') !== -1){
        var card = b.closest('.card') || b.parentNode;
        if(card && card.innerText.indexOf('No server tracking') !== -1) card.remove();
        else b.remove();
      }
    });

    // 3. Remove quickbar emergency numbers + About
    document.querySelectorAll('.v3-quickbar').forEach(function(el){ el.remove(); });

    // 4. Remove Clear My Data
    document.querySelectorAll('button').forEach(function(b){
      var oc = (b.getAttribute('onclick') || '');
      if(oc.indexOf('v32ClearData') !== -1) b.remove();
    });

    // 5. Remove About links/buttons
    document.querySelectorAll('a, button').forEach(function(el){
      var t = (el.innerText || '').trim();
      var oc = (el.getAttribute('onclick') || '');
      if(t.indexOf('About') !== -1 || oc.indexOf("v3OpenModal('about')") !== -1 || oc.indexOf('v3OpenModal("about")') !== -1){
        el.remove();
      }
    });

    // 6. Remove Check Update
    document.querySelectorAll('a, button').forEach(function(el){
      var t = (el.innerText || '').trim();
      var oc = (el.getAttribute('onclick') || '');
      if((t.indexOf('Update') !== -1 && t.indexOf('🔄') !== -1) || oc.indexOf('v31CheckUpdate') !== -1){
        el.remove();
      }
    });

    // 7. Remove Chamber Profile & PDF Merge subtabs
    ['v31tab_chP','chP','v31tab_pdfP','pdfP'].forEach(function(id){
      var el = document.getElementById(id);
      if(el) el.remove();
    });
    document.querySelectorAll('.sub-btn').forEach(function(b){
      var t = (b.innerText || '');
      if(t.indexOf('Chamber Profile') !== -1 || t.indexOf('PDF Merge') !== -1) b.remove();
    });

    // 8. Remove Rights & Dictionary
    ['v3RightsBtn','rightsPanel'].forEach(function(id){
      var el = document.getElementById(id);
      if(el) el.remove();
    });
    document.querySelectorAll('.sub-btn').forEach(function(b){
      var t = (b.innerText || '');
      if(t.indexOf('Rights & Dictionary') !== -1 || t.indexOf('अधिकार व शब्दकोश') !== -1) b.remove();
    });

    // 9. Remove SMS CNR button
    document.querySelectorAll('button').forEach(function(b){
      var t = (b.innerText || '');
      var oc = (b.getAttribute('onclick') || '');
      if(t.indexOf('SMS से Status') !== -1 || oc.indexOf('smsCnr') !== -1) b.remove();
    });

    // 10. Keep ✅ App Ready v2.0
    var status = document.getElementById('jsStatus');
    if(status){
      status.innerText = '✅ App Ready v2.0';
      status.style.color = '#22c55e';
      status.style.fontWeight = 'bold';
      status.style.display = 'inline';
    }
  }

  // Disable old voice/adhikar functions if called
  window.startVoice = function(){};
  window.speakActive = function(){};
  window.makeCard = function(){};
  window.openAdhikarCard = function(){};

  function run(){
    setTimeout(cleanUI, 300);
    setTimeout(cleanUI, 1000);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();