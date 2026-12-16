/**
 * =========================================================================
 * CẦU NỐI GOOGLE APPS SCRIPT — GIA SƯ AI SOCRATES TOÁN 6
 * Thầy Nguyễn Tiến Túc — Trường THCS Thành An
 * HƯỚNG DẪN TRIỂN KHAI 3 DÒNG DÀNH CHO THẦY/CÔ:
 * 1. Vào https://script.google.com -> Dự án mới -> Dán toàn bộ mã này vào Code.gs -> Lưu (Ctrl+S).
 * 2. Vào Cài đặt dự án (biểu tượng bánh răng) -> Thuộc tính tập lệnh -> Thêm: GEMINI_API_KEY = <Khóa Gemini của thầy>.
 * 3. Nhấn Triển khai -> Tùy chọn triển khai mới -> Ứng dụng web (Chạy dưới tên: Tôi; Quyền truy cập: Bất kỳ ai) -> Dán link /exec vào Trạm 2 trên web.
 * =========================================================================
 */

var ALLOWED_PASSWORDS = ['TOAN6THANHAN'];
var GEMINI_MODEL      = 'gemini-2.5-flash';

var SOCRATIC_SYSTEM_INSTRUCTION = [
  'Bạn là Gia sư AI môn Toán 6 theo phương pháp Socrates của Thầy Nguyễn Tiến Túc — Trường THCS Thành An (SGK Kết nối tri thức — GDPT 2018).',
  'NGUYÊN TẮC BẮT BUỘC:',
  '1. CHỈ tập trung vào ĐÚNG đề bài học sinh đang vướng; TUYỆT ĐỐI không nhắc thêm chủ đề, quy tắc hay dạng toán khác không có trong đề.',
  '2. Trả lời thật ngắn gọn, súc tích (tối đa 3 gạch đầu dòng ngắn, đi thẳng vào bước giải hoặc lỗi sai).',
  '3. TUYỆT ĐỐI KHÔNG giải trọn bài và KHÔNG đưa ra đáp số cuối cùng.',
  '4. TUYỆT ĐỐI KHÔNG dùng ký hiệu suy ra hay tương đương; dùng từ nối tiếng Việt như "nên", "do đó", "suy ra". Giữ nguyên phân số ở bước trung gian.',
  '5. Thực hiện đúng nấc yêu cầu:',
  '   - Nấc 1: Chốt dữ kiện đề cho, câu hỏi cần tìm và đúng 1 quy tắc/công thức áp dụng cho bài này.',
  '   - Nấc 2: Gợi mở 1-2 bước biến đổi đầu tiên gắn trực tiếp số liệu trong đề để học sinh tự tính.',
  '   - Nấc 3: Đọc lời giải nháp, chỉ thẳng đúng Dòng bị sai (hoặc cần kiểm tra) và đặt 1 câu hỏi ngắn giúp em tự sửa.'
].join('\n');

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sanitizeSocratic(text) {
  var s = String(text || '').trim();
  s = s.replace(/\s*(?:⇒|⇔|<=>|=>)\s*/g, ', suy ra ');
  s = s.replace(/(?:đáp số|kết quả cuối cùng|vậy đáp án là)\s*[:：][^\n.!?]*/gi,
    'Em hãy tự tính bước chốt cuối cùng để kiểm tra đáp số nhé!');
  return s;
}

function doGet() {
  return jsonOut({
    ok: true,
    service: 'Gia su AI Socrates Toan 6 — Thay Nguyen Tien Tuc, Truong THCS Thanh An',
    hint: 'Gui yeu cau POST dang text/plain kem mat khau truy cap de nhan goi mo 3 nac ngan gon.'
  });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var body = JSON.parse(raw);

    var pass = String(body.password || '').trim();
    if (ALLOWED_PASSWORDS.indexOf(pass) === -1) {
      return jsonOut({
        error: 'WRONG_PASSWORD',
        message: 'Mật khẩu truy cập cầu nối chưa đúng (mặc định: TOAN6THANHAN).'
      });
    }

    var apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
    if (!apiKey) {
      return jsonOut({
        error: 'MISSING_KEY',
        message: 'Chưa cấu hình GEMINI_API_KEY trong Thuộc tính tập lệnh của Apps Script.'
      });
    }

    var level = Number(body.level) || 1;
    var question = String(body.question || '').trim().slice(0, 2000);
    var draft = String(body.draft || '').trim().slice(0, 2000);
    var imageBase64 = String(body.imageBase64 || '').trim();
    var imageMime = String(body.imageMime || 'image/png').trim();

    if (!question && !imageBase64) {
      return jsonOut({
        error: 'EMPTY_INPUT',
        message: 'Em chưa nhập câu hỏi hoặc đính kèm ảnh bài tập.'
      });
    }

    var levelPrompt = level === 1
      ? 'Nấc 1 (Chốt dữ kiện & đúng 1 công thức của bài này — tối đa 2 gạch đầu dòng)'
      : level === 2
        ? 'Nấc 2 (Gợi mở 1-2 bước đầu tiên gắn số liệu đề bài — không giải hết)'
        : 'Nấc 3 (Chỉ thẳng đúng dòng sai/cần sửa trong nháp + 1 câu hỏi tự sửa — tuyệt đối không giải hộ)';

    var userText = 'Yêu cầu: ' + levelPrompt + '\nĐề bài Toán 6:\n' + (question || '(Xem ảnh bài tập đính kèm)');
    if (level === 3) {
      userText += '\nLời giải nháp của học sinh:\n' + (draft || '(Chưa có lời giải nháp)');
    }

    var parts = [{ text: userText }];
    if (imageBase64) {
      parts.push({ inline_data: { mime_type: imageMime, data: imageBase64 } });
    }

    var payload = {
      system_instruction: { parts: [{ text: SOCRATIC_SYSTEM_INSTRUCTION }] },
      contents: [{ role: 'user', parts: parts }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 450 }
    };

    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
              encodeURIComponent(GEMINI_MODEL) + ':generateContent?key=' + encodeURIComponent(apiKey);

    var response = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    var code = response.getResponseCode();
    if (code === 429) {
      return jsonOut({
        error: 'RATE_LIMIT',
        message: 'Cầu nối AI đang tạm hết hạn mức (429). Em đợi 30 giây hoặc học tiếp bằng Gợi ý Offline nhé!'
      });
    }
    if (code === 401 || code === 403) {
      return jsonOut({
        error: 'AUTH_ERROR',
        message: 'Khóa GEMINI_API_KEY trong Apps Script chưa hợp lệ.'
      });
    }
    if (code < 200 || code >= 300) {
      return jsonOut({
        error: 'API_ERROR',
        message: 'Máy chủ AI tạm thời bận (mã ' + code + '). Em chuyển sang Gợi ý Offline nhé!'
      });
    }

    var data = JSON.parse(response.getContentText());
    var reply = '';
    if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
      reply = data.candidates[0].content.parts.map(function(p) { return p.text || ''; }).join('\n');
    }
    if (!reply) {
      return jsonOut({
        error: 'EMPTY_REPLY',
        message: 'AI chưa tạo được gợi ý — em dùng Gợi ý Offline nhé.'
      });
    }

    return jsonOut({ ok: true, level: level, reply: sanitizeSocratic(reply) });
  } catch (err) {
    return jsonOut({
      error: 'SERVER_ERROR',
      message: 'Có trục trặc nhỏ khi kết nối cầu nối. Em tiếp tục dùng Gợi ý Offline nhé!'
    });
  }
}
