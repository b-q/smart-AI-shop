// Simple native popup chat using Bootstrap modal
// No backend connection, just UI

document.addEventListener('DOMContentLoaded', function() {
  // Create modal HTML if not present
  if (!document.getElementById('chatbotModal')) {
    const modalHtml = `
      <div class="modal fade" id="chatbotModal" tabindex="-1" role="dialog" aria-labelledby="chatbotModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-bottom-right" role="document" style="position:fixed;bottom:32px;right:32px;max-width:350px;margin:0;z-index:1050;">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="chatbotModalLabel">Chatbot</h5>
              <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div class="modal-body" id="chatbot-messages">
              <div class="bot-message">Hi! How can I help you today?</div>
            </div>
            <div class="modal-footer p-2">
              <input id="chatbot-input" type="text" class="form-control mr-2" placeholder="Type your message..." style="flex:1;">
              <button id="chatbot-send-btn" class="cymbal-button-primary">Send</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  // Add floating button if not present
  if (!document.getElementById('open-chatbot-btn')) {
    const btn = document.createElement('button');
    btn.id = 'open-chatbot-btn';
    btn.className = 'cymbal-button-primary';
    btn.style = 'position:fixed;bottom:32px;right:32px;z-index:1040;width:60px;height:60px;font-size:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.2);';
    btn.innerText = '💬';
    document.body.appendChild(btn);
  }

  // Show modal on button click
  document.getElementById('open-chatbot-btn').onclick = function() {
    $('#chatbotModal').modal('show');
  };

  // Send message (no backend)
  document.getElementById('chatbot-send-btn').onclick = function() {
    const input = document.getElementById('chatbot-input');
    const messages = document.getElementById('chatbot-messages');
    const userMsg = input.value.trim();
    if (!userMsg) return;
    const div = document.createElement('div');
    div.className = 'user-message';
    div.innerText = userMsg;
    messages.appendChild(div);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;
  };
});
