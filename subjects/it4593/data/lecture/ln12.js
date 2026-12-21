window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 12,
  title: "Các bài tập thực hành",
  slide: "Thực hành MATLAB",
  pages: "tr. 238–256",
  shortChapter: null,
  quizChapter: null,
  summary: "Mô phỏng đóng vai trò quan trọng trong kỹ thuật truyền thông, giúp các nhà nghiên cứu và kỹ sư kiểm chứng ý tưởng trước khi triển khai thực tế. Thông qua mô phỏng, các hệ thống truyền dẫn, điều chế và mã hóa có thể được phân tích chi tiết trong nhiều điều kiện khác nhau. Điều này giúp tiết kiệm chi phí và thời gian so với việc xây dựng mô hình vật lý ngay từ đầu. Bên cạnh đó, mô phỏng cho phép phát hiện và tối ưu hóa hiệu suất hệ thống, từ đó nâng cao độ tin cậy và chất lượng dịch vụ. Nhờ vậy, lập trình mô phỏng trở thành công cụ thiết yếu trong nghiên cứu, giảng dạy và phát triển công nghệ truyền thông hiện đại. Trong chương này, chúng ta sẽ làm quen với sử dụng MATLAB để tiến hành thiết kế, mô phỏng hệ thống truyền thông đã được học.",
  sections: [
    {
      heading: "12.1 Mô phỏng Monte-Carlo và đặc tính nhiễu Gaussian",
      bodyHtml: `<p>Trong khuôn khổ bài thực hành, sinh viên cần nắm vững các kiến thức và kỹ năng lập trình cơ bản liên quan đến xử lý tín hiệu số, bao gồm việc sử dụng thành thạo các hàm liên quan trong MATLAB. Ngoài ra, sinh viên cần hiểu rõ và biết cách triển khai các khái niệm toán học như hàm tích chập, tích phân và hàm tương quan, vốn là nền tảng trong phân tích và xử lý tín hiệu. Về mặt thực hành, sinh viên cần biết cách sinh dữ liệu ngẫu nhiên tuân theo phân phối Gaussian, đồng thời có khả năng hiển thị các tín hiệu này thông qua các biểu đồ thời gian, histogram và mật độ phổ công suất để đánh giá các đặc trưng thống kê và phổ tần của tín hiệu. Những kiến thức và kỹ năng này đóng vai trò thiết yếu trong việc phát triển tư duy phân tích, trực quan hóa dữ liệu tín hiệu cũng như chuẩn bị cho các ứng dụng nâng cao trong lĩnh vực truyền thông.</p>
<h4>12.1.1 Cơ sở kiến thức</h4>
<p>Phân phối chuẩn (Gaussian), histogram của dữ liệu, hàm tự tương quan (auto-correlation function), hàm mật độ xác suất (probability density function).</p>
<h4>12.1.2 Yêu cầu</h4>
<p>Sinh viên sử dụng các hàm của MATLAB (bao gồm <code>randn</code>, <code>plot</code>, <code>hist</code>, <code>trapz</code>, <code>conv</code>, <code>flipud</code>, <code>chol</code>, <code>repmat</code>, <code>fft</code>, <code>fftshift</code>, <code>mean</code>) để thực hiện các bước thực hành:</p>
<ol>
<li>Vẽ hàm mật độ xác suất (probability density function) của phân phối Gaussian với các đặc tính thống kê bao gồm kỳ vọng $\\mu = 0$ và phương sai $\\sigma^2 = 2$.</li>
<li>Tạo $N = 100000$ mẫu $(X_1, \\dots, X_N)$ theo phân phối Gaussian với kỳ vọng $\\mu = 0$ và phương sai $\\sigma^2 = 2$. Từ $N$ mẫu, kiểm tra ngược lại kỳ vọng và phương sai bằng thực nghiệm sử dụng công thức:
$$\\mu = \\frac{X_1 + \\dots + X_N}{N}, \\tag{12.1}$$
$$\\sigma^2 = \\frac{\\sum_{i=1}^{N} (X_i - \\mu)^2}{N}. \\tag{12.2}$$</li>
<li>Vẽ hàm mật độ xác suất theo thực nghiệm và lý thuyết. Nhận xét kết quả thực nghiệm và lý thuyết bằng cách thay đổi giá trị $N \\in \\{10^2, 10^3, 10^4, 10^5, 10^6\\}$.</li>
<li>Tìm hiểu về hàm tự tương quan và tính giá trị tự tương quan với $N$ mẫu dữ liệu Gaussian. Vẽ kết quả.</li>
<li>Sinh mẫu dữ liệu theo phân phối Gaussian và vẽ hàm mật độ phổ công suất.</li>
</ol>
<h4>12.1.3 Mã nguồn tham khảo và một số kết quả</h4>
<p>Sinh viên sử dụng phần mềm MATLAB để thực thi chương trình. Lưu ý kết quả có thể không giống hoàn toàn với các yêu cầu đề ra, sinh viên phải tùy chỉnh.</p>
<div class="code-block"><div class="code-head"><span>matlab</span><span>Mã nguồn mô phỏng nhiễu Gaussian</span></div><pre><code>clc; clear; close all;
L = 100000; % Sample length for the random signal
mu = 0;
sigma = 2;
X = sigma*randn(L, 1) + mu;
figure();
subplot(2, 2, 1)
plot(X);
title(['Gaussian noise: \\mu_x = ', num2str(mu), ' \\sigma^2 = ', num2str(sigma^2)])
xlabel('Samples')
ylabel('Sample Values')
grid on;
% Plot Gaussian distribution
subplot(2, 2, 2)
n = 100; % number of histogram bins
[f, x] = hist(X, n);
bar(x, f/trapz(x, f)); hold on;
% Theoretical PDF of Gaussian Random Variable
g = (1/(sqrt(2*pi)*sigma))*exp(-((x-mu).^2)/(2*sigma^2));
plot(x, g); hold off; grid on;
title('Theoretical PDF and Simulated PDF of Gaussian Noise');
legend('Histogram', 'Theoretical PDF');
xlabel('Bins');
ylabel('PDF f_x(x)');
% Compute the auto-correlation function
Rxx = 1/L*conv(flipud(X), X);
lags = (-L+1):1:(L-1);
subplot(2, 2, 3);
plot(lags, Rxx);
title('Auto-correlation Function of Gaussian noise');
xlabel('Lags')
ylabel('Correlation')
grid on;
% Plot PSD
L = 1000;
N = 1024;
MU = mu*ones(1, N);
Cxx = (sigma^2)*diag(ones(N, 1));
R = chol(Cxx);
z = repmat(MU, L, 1) + randn(L, N)*R;
Z = 1/sqrt(N)*fft(z, [], 2);
Pzavg = mean(Z.*conj(Z));
normFreq = [-N/2:N/2-1]/N;
Pzavg = fftshift(Pzavg);
subplot(2, 2, 4);
plot(normFreq, 10*log10(Pzavg), 'r');
axis([-0.5 0.5 0 10]); grid on;
ylabel('Power Spectral Density (dB/Hz)');
xlabel('Normalized Frequency');
title('PSD of Gaussian noise');</code></pre></div>
<p>Một số kết quả sinh ra từ đoạn mã nguồn trên như sau:</p>
<p><i>Hình 12.1: Tín hiệu nhiễu Gaussian trong miền thời gian; Histogram và hàm mật độ xác suất lý thuyết của nhiễu Gaussian.</i></p>
<p><i>Hình 12.2: Hàm tự tương quan của nhiễu Gaussian và Phổ công suất (PSD) của nhiễu Gaussian.</i></p>`,
      svg: null
    },
    {
      heading: "12.2 Xây dựng hệ thống truyền thông sử dụng điều chế 2-ASK",
      bodyHtml: `<p>Hệ thống điều chế 2-ASK (amplitude shift keying) là một trong những sơ đồ điều chế đơn giản nhất, trong đó tín hiệu nhị phân được ánh xạ trực tiếp sang các mức biên độ khác nhau của sóng mang. Trong trường hợp cơ bản, bit ‘0’ được ánh xạ thành mức biên độ bằng không, trong khi bit ‘1’ được ánh xạ thành một biên độ dương cố định $A$. Việc gán nhãn nhị phân này tương ứng với ánh xạ từ không gian Hamming $\\{0, 1\\}$ sang tập biên độ $\\{0, A\\}$, trong đó khoảng cách Hamming giữa hai mã nhị phân phản ánh độ khác biệt tối thiểu để nhận dạng tín hiệu tại bộ thu. Hệ thống như vậy được thiết kế trong không gian Hamming nhằm tối ưu hóa khả năng phân biệt tín hiệu trong môi trường nhiễu.</p>
<p>Phương trình sóng mang trong 2-ASK có dạng hàm điều hòa $s(t) = A\\sin(2\\pi f_c t)$ khi bit đầu vào là ‘1’ và bằng 0 khi bit là ‘0’, với $f_c$ là tần số sóng mang và $T_b$ là chu kỳ bit. Trong môi trường lý tưởng không có nhiễu, tín hiệu nhận được tại bộ thu sẽ giữ nguyên dạng và có thể được giải điều chế thông qua so sánh với một ngưỡng cố định (thường là $A/2$). Tuy nhiên, trong thực tế, tín hiệu truyền qua kênh thường bị ảnh hưởng bởi nhiễu trắng Gaussian (AWGN), làm cho tín hiệu nhận được trở thành $r(t) = s(t) + n(t)$, trong đó $n(t)$ là nhiễu có phân phối chuẩn $\\mathcal{N}(0, N_0/2)$. Để giải điều chế trong điều kiện này, hệ thống sử dụng bộ phát hiện tín hiệu dựa trên so sánh mức biên độ với ngưỡng quyết định tối ưu, cho phép ước lượng bit gốc với xác suất lỗi nhỏ nhất. Phân tích xác suất lỗi bit (BER) cho 2-ASK trong kênh AWGN cho thấy hiệu suất phụ thuộc vào tỷ số tín hiệu trên nhiễu $E_b / N_0$, và được biểu diễn qua hàm $\\operatorname{erfc}$. So với truyền dẫn lý tưởng (không có nhiễu), BER trong thực tế luôn lớn hơn 0 và phụ thuộc vào biên độ truyền cũng như mức nhiễu nền.</p>
<h4>12.2.1 Cơ sở kiến thức</h4>
<p><b>Bên phát:</b> Kiến trúc bộ phát bao gồm dữ liệu nhị phân, sóng mang, điều chế 2-ASK, không gian Hamming, gán nhãn nhị phân.</p>
<p><b>Bên thu:</b> Kiến trúc bộ thu bao gồm cơ chế hoạt động và vai trò của bộ lọc phối hợp trong việc phát hiện tín hiệu. Giải điều chế tín hiệu 2-ASK. Khái niệm BER, SNR, và công thức tính BER lý thuyết cho 2-ASK.</p>
<h4>12.2.2 Yêu cầu</h4>
<p>Sinh viên sử dụng hàm của MATLAB (bao gồm <code>sin</code>, <code>ones</code>, <code>zeros</code>, <code>randn</code>, <code>plot</code>, <code>conv</code>, <code>flip</code>, <code>mean</code>, <code>sum</code>, <code>length</code>, <code>log10</code>, <code>semilogy</code>) để thực hiện các bước thực hành:</p>
<ol>
<li>Định nghĩa chu kỳ bit $T_b$, tần số sóng mang $f_c$, định nghĩa sóng mang $c = \\sqrt{\\frac{2}{T_b}}\\sin(2\\pi f_c t)$. Vẽ sóng mang.</li>
<li>Sinh $N$ mẫu dữ liệu nhị phân. Vẽ giá trị của các mẫu dữ liệu và vẽ các mẫu dữ liệu nhị phân với chu kỳ bit $T_b$.</li>
<li>Thực hiện gán nhãn nhị phân và điều chế tín hiệu 2-ASK.</li>
<li>Vẽ tín hiệu điều chế và so sánh với lý thuyết.</li>
<li>Thực hiện thêm nhiễu Gaussian. Vẽ và quan sát tín hiệu sau khi điều chế dưới tác dụng của nhiễu Gaussian.</li>
<li>Cài đặt bộ lọc phối hợp bao gồm thiết kế bộ lọc phối hợp phù hợp với sóng mang và chu kỳ bit đã thiết lập. Sau đó, áp dụng bộ lọc lên tín hiệu đầu vào (có và không có nhiễu).</li>
<li>Hiển thị kết quả thu không nhiễu bao gồm truyền tín hiệu 2-ASK không nhiễu qua bộ lọc phối hợp. Sau đó, hiển thị tín hiệu sau lọc và thực hiện giải điều chế để khôi phục tín hiệu.</li>
<li>Thu tín hiệu có nhiễu bao gồm truyền tín hiệu 2-ASK có nhiễu Gaussian trắng (AWGN) qua bộ lọc phối hợp. Hiển thị tín hiệu đầu ra và giải điều chế bằng phương pháp ML.</li>
<li>Tăng số bit truyền thông tin, phân tích BER theo SNR bao gồm thay đổi SNR, tăng số lượng bit truyền, tính BER thực nghiệm. Vẽ đồ thị biểu diễn BER thực nghiệm theo SNR.</li>
<li>So sánh với lý thuyết bao gồm xây dựng công thức tính BER lý thuyết (sinh viên cần xem lại các bài giảng đã học để xây dựng). Vẽ đồ thị BER lý thuyết và so sánh với thực nghiệm (trên cùng biểu đồ). Cuối cùng, sinh viên cần nhận xét kết quả lý thuyết và mô phỏng.</li>
</ol>
<h4>12.2.3 Mã nguồn tham khảo và một số kết quả</h4>
<p>Sinh viên sử dụng phần mềm MATLAB để thực thi chương trình mã nguồn sau. Lưu ý nếu kết quả có thể không giống hoàn toàn với các yêu cầu đề ra, sinh viên phải biết cách tùy chỉnh.</p>
<div class="code-block"><div class="code-head"><span>matlab</span><span>Mã nguồn mô phỏng quá trình điều chế và giải điều chế biên độ (ASK) với nhiễu Gaussian</span></div><pre><code>clc; clear all; close all;
% GENERATE CARRIER SIGNAL
Tb = 1; fc = 10;
t = 0:Tb/100:1;
c = sqrt(2/Tb)*sin(2*pi*fc*t);
% generate message signal
N = 8;
m = rand(1, N);
t1 = 0; t2 = Tb
for i = 1:N
    t = [t1:.01:t2]
    if m(i) &gt; 0.5
        m(i) = 1;
        m_s = ones(1, length(t));
    else
        m(i) = 0;
        m_s = zeros(1, length(t));
    end
    message(i, :) = m_s;
    % product of carrier and message
    ask_sig(i, :) = c.*m_s + randn(1, 101);
    t1 = t1 + (Tb + .01);
    t2 = t2 + (Tb + .01);
    % plot the message and ASK signal
    subplot(5, 1, 2);
    axis([0 N -2 2]);
    plot(t, message(i, :), 'r');
    title('message signal');
    xlabel('t---&gt;');
    ylabel('m(t)');
    grid on
    hold on
    subplot(5, 1, 4);
    plot(t, ask_sig(i, :));
    title('ASK signal');
    xlabel('t---&gt;');
    ylabel('s(t)');
    grid on
    hold on
end
hold off
% Plot the carrier signal and input binary data
subplot(5, 1, 3);
plot(t, c);
title('carrier signal');
xlabel('t---&gt;');
ylabel('c(t)');
grid on
subplot(5, 1, 1);
stem(m);
title('binary data bits');
xlabel('n---&gt;');
ylabel('b(n)');
grid on
% =========================================
% ASK Demodulation
t1 = 0; t2 = Tb
for i = 1:N
    t = [t1:Tb/100:t2]
    % correlator
    x = sum(c.*ask_sig(i, :));
    % decision device
    if x &gt; 0
        demod(i) = 1;
    else
        demod(i) = 0;
    end
    t1 = t1 + (Tb + .01);
    t2 = t2 + (Tb + .01);
end
% plot demodulated binary data bits
subplot(5, 1, 5); stem(demod);
title('ASK demodulated signal');
xlabel('n---&gt;');
ylabel('b(n)');
grid on</code></pre></div>
<p>Một số kết quả sinh ra từ đoạn mã nguồn trên như sau:</p>
<p><i>Hình 12.3: Quá trình điều chế và giải điều chế biên độ (ASK) với nhiễu Gaussian.</i></p>`,
      svg: null
    },
    {
      heading: "12.3 Xây dựng hệ thống truyền thông sử dụng điều chế m-PSK",
      bodyHtml: `<p>Trong thiết kế hệ thống thông tin số, việc hiểu rõ khái niệm điều chế $m$-PSK ($m$-ary Phase Shift Keying) là nền tảng để tối ưu hiệu suất truyền dẫn. Người thiết kế cần lựa chọn số mức điều chế $m$ (ví dụ: 2, 4, 8, 16) phù hợp với yêu cầu về băng thông, tốc độ dữ liệu và chất lượng tín hiệu, vì giá trị $m$ càng lớn thì tốc độ truyền dữ liệu càng tăng nhưng độ nhạy với nhiễu cũng cao hơn. Đồng thời, cần nắm vững cách xây dựng và phân tích các thành phần của hệ thống phát và thu tín hiệu $m$-PSK, bao gồm khối sinh chuỗi bit nhị phân, ánh xạ bit sang pha, tạo sóng mang, cũng như các khối giải điều chế và giải mã ở phía thu. Việc hiểu mối liên hệ giữa không gian Hamming, cách gán nhãn nhị phân và sơ đồ chòm sao điều chế giúp tối ưu hóa khả năng chống lỗi, đặc biệt khi kết hợp với kỹ thuật Gray coding để giảm xác suất lỗi bit. Cuối cùng, cần so sánh tín hiệu lý thuyết và tín hiệu thực tế trong môi trường thông qua các chỉ số SER (Symbol Error Rate) và BER (Bit Error Rate), từ đó đánh giá ảnh hưởng của nhiễu, méo và các yếu tố kênh truyền để tinh chỉnh hệ thống đạt hiệu suất mong muốn.</p>
<h4>12.3.1 Cơ sở kiến thức</h4>
<p>Các kiến thức cơ bản về điều chế $m$-PSK, sóng mang, tín hiệu số, khoảng cách Hamming, chòm sao điều chế, nhiễu trắng Gaussian (AWGN).</p>
<h4>12.3.2 Yêu cầu</h4>
<p>Sinh viên sử dụng hàm của MATLAB (bao gồm <code>randi</code>, <code>bi2de</code>, <code>conv</code>, <code>flip</code>, <code>randn</code>, <code>plot</code>, <code>mean</code>, <code>sum</code>, <code>length</code>, <code>log10</code>, <code>semilogy</code>) để thực hiện các bước thực hành:</p>
<ol>
<li><b>Sinh chuỗi bit ngẫu nhiên:</b> Tiến hành tạo ra dữ liệu nguồn cho hệ thống truyền dẫn là chuỗi bit nhị phân ngẫu nhiên dài $N$.</li>
<li><b>Gán nhãn nhị phân:</b> Chuyển đổi chuỗi bit thành các ký hiệu (symbol) chuẩn bị cho bước điều chế. Cụ thể, nhóm các bit thành từng cụm có độ dài $k = \\log_2 m$. Sau đó, ánh xạ các nhóm bit vào vị trí trong chòm sao $m$-PSK (các pha tương ứng).</li>
<li><b>Đưa lên sóng mang:</b> Đưa các ký hiệu đã gán nhãn vào tín hiệu sóng mang điều chế để truyền đi bằng cách sử dụng công thức điều chế pha
$$s_k(t) = A\\cos(2\\pi f_c t + \\theta_k), \\tag{12.3}$$
trong đó $\\theta_k = \\frac{2\\pi k}{M}$ là pha tương ứng với ký hiệu thứ $k$; $A$ là biên độ sóng mang; $f_c$ là tần số sóng mang (Hz); và $t$ là thời gian. Sau đó, sinh viên viết mã nguồn tạo ra dạng sóng truyền theo thời gian.</li>
<li><b>Thêm nhiễu AWGN vào sóng truyền:</b> Mô phỏng kênh truyền trong thực tế, nơi tín hiệu bị ảnh hưởng bởi nhiễu. Cụ thể, sinh viên thêm nhiễu Gaussian trắng (AWGN) vào tín hiệu điều chế. Ngoài ra, sinh viên có thể điều chỉnh mức nhiễu dựa trên SNR (Signal-to-Noise Ratio).</li>
<li><b>Giải điều chế $m$-PSK:</b> Mục đích của bước này là chuyển tín hiệu thu được (bị ảnh hưởng bởi nhiễu và pha) thành các ký hiệu ban đầu bao gồm nhận tín hiệu từ kênh truyền và giải mã tín hiệu.</li>
<li><b>Tính toán BER (SER) lý thuyết và mô phỏng:</b> Vẽ đồ thị tỉ lệ lỗi theo lý thuyết và thực nghiệm theo SNR (trên cùng biểu đồ). Sau đó, sinh viên rút ra nhận xét về kết quả đạt được.</li>
</ol>
<h4>12.3.3 Mã nguồn tham khảo và một số kết quả</h4>
<p>Mã nguồn sau đây mô phỏng hệ thống QPSK. Sinh viên sử dụng phần mềm MATLAB để thực thi chương trình mã nguồn sau. Lưu ý nếu kết quả có thể không giống hoàn toàn với các yêu cầu đề ra, sinh viên phải biết cách tùy chỉnh.</p>
<div class="code-block"><div class="code-head"><span>matlab</span><span>Mã nguồn mô phỏng hệ thống QPSK</span></div><pre><code>% QPSK modulation and demodulation with BER simulation
clear; clc; close all;
M = 4;               % QPSK
k = log2(M);         % Bits per symbol
Tb = 1;              % Bit period
Ts = k * Tb;         % Symbol period
Rs = 1 / Ts;         % Symbol rate
f = 2 * Rs;          % Carrier frequency
num_samples = 100;   % Number of samples per symbol

t = Ts * (0:1/num_samples:1-1/num_samples);
carrier_signal = @(phase) cos(2 * pi * f * t + phase);

% Display carrier signals
phases = 2 * pi * (0:M-1) / M;
figure;
hold on;
for i = 1:M
    plot(t, carrier_signal(phases(i)));
end
title('Carrier signals for QPSK');
xlabel('Time (s)');
ylabel('Amplitude');
legend(arrayfun(@(x) sprintf('Phase = %.2f rad', x), phases, ...
    'UniformOutput', false));
grid on;
hold off;

len_bits = 500;
bits = randi([0 1], 1, len_bits);
num_symbols = floor(len_bits / k);
bits = bits(1:num_symbols * k);
bit_pairs = reshape(bits, k, []).';

% Gray mapping
gray_map = containers.Map({'00', '01', '11', '10'}, ...
                          {0, pi/2, pi, 3*pi/2});

% Generate data
symbol_phases = zeros(1, num_symbols);
for i = 1:num_symbols
    key = sprintf('%d%d', bit_pairs(i, 1), bit_pairs(i, 2));
    symbol_phases(i) = gray_map(key);
end

% Modulate
modulation = [];
for i = 1:num_symbols
    modulation = [modulation, carrier_signal(symbol_phases(i))];
end
t_sequence = 0:(Ts/num_samples):(num_symbols*Ts - Ts/num_samples);

% Plot modulated signal
figure;
plot(t_sequence, modulation);
title('QPSK Modulated Signal');
xlabel('Time (s)');
ylabel('Amplitude');
grid on;

% Add AWGN
mu = 0;
No = 10;
noise = sqrt(No/2) * randn(1, length(modulation));
r_t = modulation + noise;

% Plot noisy signal
figure;
plot(t_sequence, r_t);
title('QPSK Modulated Signal with AWGN');
xlabel('Time (s)');
ylabel('Amplitude');
grid on;

% Demodulation
gray_map_inv = containers.Map({0, pi/2, pi, 3*pi/2}, ...
                              {[0 0], [0 1], [1 1], [1 0]});
demod_bits = [];
reference_carriers = containers.Map('KeyType', 'double', ...
    'ValueType', 'any');
for p = phases
    reference_carriers(p) = carrier_signal(p);
end

for i = 1:num_symbols
    symbol = r_t((i-1)*num_samples+1:i*num_samples);
    max_corr = -Inf;
    best_phase = 0;
    for p = phases
        ref = reference_carriers(p);
        corr = trapz(symbol .* ref);
        if corr &gt; max_corr
            max_corr = corr;
            best_phase = p;
        end
    end
    demod_bits = [demod_bits, gray_map_inv(best_phase)];
end

% Plot original and demodulated bits
demo_bit = repelem(demod_bits, num_samples);
y_bit = repelem(bits(1:length(demod_bits)), num_samples);
x_bit = Tb * (0:length(y_bit)-1) / num_samples;

figure;
stairs(x_bit, y_bit);
title('Original Bit Sequence');
ylim([-0.2, 1.2]);
grid on;

figure;
stairs(x_bit, demo_bit);
title('Demodulated Bit Sequence');
ylim([-0.2, 1.2]);
grid on;

% Compute BER
P_b = sum(demod_bits ~= bits(1:length(demod_bits))) / length(demod_bits) * 100;
fprintf('BER: %.2f%%\\n', P_b);

Eb = trapz(modulation(1:num_samples).^2) / k;
Eb_No_db = linspace(-10, 4, 100);
BER_sim = zeros(size(Eb_No_db));

reference_carriers = containers.Map('KeyType', 'double', ...
    'ValueType', 'any');
for p = phases
    reference_carriers(p) = carrier_signal(p);
end

for idx = 1:length(Eb_No_db)
    Eb_No = 10^(Eb_No_db(idx)/10);
    No_i = Eb / Eb_No;
    noise = sqrt(No_i/2) * randn(1, length(modulation));
    r_t = modulation + noise;

    demod_bits = [];
    for i = 1:num_symbols
        symbol = r_t((i-1)*num_samples+1:i*num_samples);
        max_corr = -Inf;
        best_phase = 0;
        for p = phases
            ref = reference_carriers(p);
            corr = trapz(symbol .* ref);
            if corr &gt; max_corr
                max_corr = corr;
                best_phase = p;
            end
        end
        demod_bits = [demod_bits, gray_map_inv(best_phase)];
    end

    BER_sim(idx) = sum(demod_bits ~= bits(1:length(demod_bits))) / length(demod_bits);
end

% ====== BER ======
Eb_No = 10.^(Eb_No_db/10);
BER_theory = 0.5 * erfc(sqrt(Eb_No));
figure;
semilogy(Eb_No_db, BER_theory, 'LineWidth', 2); hold on;
semilogy(Eb_No_db, BER_sim, '.', 'MarkerSize', 10);
xlabel('$E_b/N_0$ (dB)', 'Interpreter', 'latex');
ylabel('BER');
title('BER vs $E_b/N_0$ for QPSK', 'Interpreter', 'latex');
legend('Theoretical BER', 'Simulated BER');
grid on;</code></pre></div>
<p>Một số kết quả sinh ra từ đoạn mã nguồn trên như sau:</p>
<p><i>Hình 12.4: Sóng mang QPSK.</i></p>
<p><i>Hình 12.5: Quá trình điều chế QPSK.</i></p>
<p><i>Hình 12.6: Tỉ lệ lỗi Bit hệ thống điều chế tín hiệu QPSK.</i></p>`,
      svg: null
    },
    {
      heading: "12.4 Mô phỏng biểu đồ mắt",
      bodyHtml: `<p>Trong lĩnh vực truyền thông số, biểu đồ mắt là một công cụ trực quan quan trọng giúp đánh giá chất lượng tín hiệu. Đồ thị này cho phép quan sát các đặc trưng như độ mở của mắt, can nhiễu giữa các ký hiệu, jitter thời gian và độ méo dạng tín hiệu. Một đồ thị mắt càng mở rộng chứng tỏ tín hiệu càng ít bị méo và khả năng phân biệt các ký hiệu càng cao, phản ánh hiệu quả truyền thông tốt hơn.</p>
<p>Để hiểu rõ hơn về ảnh hưởng của các bộ lọc định hình xung, đặc biệt là bộ lọc cốt nâng (raised cosine filter), ta tiến hành thực hành vẽ đồ thị mắt với các hệ số cuốn khác nhau. Thông số hệ số cuốn điều chỉnh mức độ mở rộng của phổ tần, từ đó ảnh hưởng đến mức độ giao thoa giữa các ký hiệu. Khi hệ số cuốn thấp, xung có phổ hẹp hơn nhưng kéo dài về thời gian, dẫn đến khả năng nhiễu liên ký hiệu cao hơn. Ngược lại, hệ số cuốn cao giúp giảm nhiễu liên ký hiệu nhưng mở rộng phổ tần, gây chiếm băng thông nhiều hơn. Qua quá trình thực hành và phân tích đồ thị mắt tương ứng với từng hệ số cuốn, ta có thể quan sát rõ sự thay đổi về độ mở mắt, mức jitter và nhiễu liên ký hiệu. Từ đó, sinh viên có thể quan sát và kết luận về việc lựa chọn thông số bộ lọc phù hợp để tối ưu hóa hiệu suất của hệ thống truyền thông số, cân bằng giữa hiệu quả sử dụng băng thông và độ tin cậy của tín hiệu nhận được.</p>
<h4>12.4.1 Cơ sở kiến thức</h4>
<p>Biểu đồ mắt, bộ lọc cos nâng, bộ lọc RRC.</p>
<h4>12.4.2 Yêu cầu</h4>
<p>Sinh viên sử dụng các hàm của MATLAB (bao gồm <code>rand</code>, <code>randi</code>, <code>randn</code>, <code>abs</code>, <code>real</code>, <code>imag</code>, <code>mean</code>, <code>sum</code>, <code>find</code>, <code>pi</code>, <code>sin</code>, <code>cos</code>, <code>conv</code>, <code>reshape</code>, <code>filter</code>, <code>plot</code>, <code>xlabel</code>, <code>ylabel</code>, <code>title</code>, <code>grid</code>, <code>axis</code>) để thực hiện các bước thực hành:</p>
<ol>
<li><b>Khởi tạo và tạo chuỗi nhị phân QPSK:</b> Tạo tín hiệu ngẫu nhiên có pha và biên độ $\\pm 1$ (QPSK). Dữ liệu này sẽ được truyền qua bộ lọc để mô phỏng một hệ thống truyền số.</li>
<li><b>Thiết kế bộ lọc:</b> Đầu tiên, thiết kế bộ lọc cốt nâng (raised cosine) với hai hệ số cuốn để so sánh. Bộ lọc giúp giảm méo và nhiễu liên ký hiệu, chuẩn bị cho bước lọc tín hiệu.
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T} \\cdot \\frac{\\cos(\\alpha \\pi t / T)}{1 - (2\\alpha t / T)^2}. \\tag{12.4}$$
Thiết kế bộ lọc root raised cosine:
$$p(t) = \\frac{1}{\\sqrt{T}} \\cdot \\frac{\\sin\\!\\left(\\dfrac{\\pi t (1 - \\alpha)}{T}\\right) + \\dfrac{4\\alpha t}{T}\\cos\\!\\left(\\dfrac{\\pi t (1 + \\alpha)}{T}\\right)}{\\dfrac{\\pi t}{T}\\left(1 - \\left(\\dfrac{4\\alpha t}{T}\\right)^2\\right)}. \\tag{12.5}$$
<div class="th-note">
<b>Lưu ý hiệu đính công thức in trong giáo trình:</b> Bản in gốc của (12.4) ghi mẫu số $1 - (\\alpha\\pi t/T)^2$, trong khi công thức chuẩn (và dòng 14 mã MATLAB bên dưới) là $1 - (2\\alpha t/T)^2$. Bản in gốc của (12.5) ghi $\\cos\\!\\left(\\frac{\\pi t(1-\\alpha)}{T}\\right)$, trong khi công thức RRC chuẩn là $\\cos\\!\\left(\\frac{\\pi t(1+\\alpha)}{T}\\right)$.
</div></li>
<li><b>Điều chế và lọc tín hiệu:</b> Sau khi đã khởi tạo chuỗi tín hiệu và thiết kế bộ lọc raised cosine (RC), bước tiếp theo là áp dụng bộ lọc lên tín hiệu để mô phỏng quá trình truyền dẫn qua kênh truyền lý tưởng có bộ lọc truyền.</li>
<li><b>Vẽ đồ thị mắt:</b> Chia tín hiệu thành các khung thời gian nhỏ và chồng lên nhau để tạo đồ thị mắt.</li>
<li><b>Đọc đồ thị mắt và rút ra kết luận:</b> Sau khi vẽ đồ thị mắt, sinh viên cần quan sát và trả lời: Đồ thị mắt mở rộng hay bị đóng? Có nhiễu ISI rõ ràng không? Đường bao tín hiệu có dao động hay ổn định? So sánh giữa $\\alpha = 0.5$ và $\\alpha = 1$: cái nào phù hợp hơn nếu cần tối ưu băng thông? Cái nào dễ lấy mẫu hơn?</li>
</ol>
<h4>12.4.3 Mã nguồn tham khảo và một số kết quả</h4>
<p>Sinh viên sử dụng phần mềm MATLAB để thực thi chương trình mã nguồn sau. Lưu ý nếu kết quả có thể không giống hoàn toàn với các yêu cầu đề ra, sinh viên phải biết cách tùy chỉnh.</p>
<div class="code-block"><div class="code-head"><span>matlab</span><span>Đồ thị mắt</span></div><pre><code>clc; clear; close all;
N = 10^4; % number of symbols
am = 2*(rand(1, N) &gt; 0.5) - 1 + 1i*(2*(rand(1, N) &gt; 0.5) - 1); % generating random binary sequence
fs = 10; % sampling frequency in Hz
% defining the sinc filter
sincNum = sin(pi*[-fs:1/fs:fs]); % numerator of the sinc function
sincDen = (pi*[-fs:1/fs:fs]); % denominator of the sinc function
sincDenZero = find(abs(sincDen) &lt; 10^-10);
sincOp = sincNum./sincDen;
sincOp(sincDenZero) = 1; % sin(pix)/(pix) = 1 for x = 0
% raised cosine filter
alpha = 0.5;
cosNum = cos(alpha*pi*[-fs:1/fs:fs]);
cosDen = (1 - (2*alpha*[-fs:1/fs:fs]).^2);
cosDenZero = find(abs(cosDen) &lt; 10^-10);
cosOp = cosNum./cosDen;
cosOp(cosDenZero) = pi/4;

gt_alpha5 = sincOp.*cosOp;

alpha = 1;
cosNum = cos(alpha*pi*[-fs:1/fs:fs]);
cosDen = (1 - (2*alpha*[-fs:1/fs:fs]).^2);
cosDenZero = find(abs(cosDen) &lt; 10^-10);
cosOp = cosNum./cosDen;
cosOp(cosDenZero) = pi/4;
gt_alpha1 = sincOp.*cosOp;

% upsampling the transmit sequence
amUpSampled = [am; zeros(fs-1, length(am))];
amU = amUpSampled(:).';

% filtered sequence
st_alpha5 = conv(amU, gt_alpha5);
st_alpha1 = conv(amU, gt_alpha1);

% taking only the first 10000 samples
st_alpha5 = st_alpha5([1:10000]);
st_alpha1 = st_alpha1([1:10000]);

% Reshape 10,000 samples into 500 frames of 20 samples (fix for original PDF typo N*fs/20 = 5000)
st_alpha5_reshape = reshape(st_alpha5, fs*2, N/20).';
st_alpha1_reshape = reshape(st_alpha1, fs*2, N/20).';

close all
figure;
plot([0:1/fs:1.99], real(st_alpha5_reshape).', 'b');
title('eye diagram with alpha = 0.5');
xlabel('time')
ylabel('amplitude')
grid on

figure;
plot([0:1/fs:1.99], real(st_alpha1_reshape).', 'b');
title('eye diagram with alpha = 1')
xlabel('time')
ylabel('amplitude')
grid on</code></pre></div>
<p>Một số kết quả sinh ra từ đoạn mã nguồn trên như sau:</p>
<p><i>Hình 12.7: Sơ đồ mắt của tín hiệu sau lọc raised cosine với hệ số roll-off $\\alpha = 0.5$.</i></p>
<p><i>Hình 12.8: Sơ đồ mắt của tín hiệu sau lọc raised cosine với hệ số roll-off $\\alpha = 1$.</i></p>`,
      svg: null
    }
  ],
  examTraps: []
});
