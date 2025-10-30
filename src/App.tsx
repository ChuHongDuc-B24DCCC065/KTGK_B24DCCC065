import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './compoments/Navbar';
import PostList from './compoments/PostList';
import Postform from './compoments/Postform';
import PostDetail from './compoments/PostDetail';
import { Post } from './types/post';
import './App.css';

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleAddPost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts(posts.map(post => 
      post.id === updatedPost.id ? updatedPost : post
    ));
  };

  const handleDeletePost = (id: number) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <PostList 
                  posts={posts} 
                  onDeletePost={handleDeletePost} 
                />
              } 
            />
            <Route 
              path="/posts" 
              element={
                <PostList 
                  posts={posts} 
                  onDeletePost={handleDeletePost} 
                />
              } 
            />
            <Route 
              path="/create" 
              element={
                <Postform 
                  posts={posts}
                  onAddPost={handleAddPost}
                  onUpdatePost={handleUpdatePost}
                />
              } 
            />
            <Route 
              path="/posts/create" 
              element={
                <Postform 
                  posts={posts}
                  onAddPost={handleAddPost}
                  onUpdatePost={handleUpdatePost}
                />
              } 
            />
            <Route 
              path="/posts/:id" 
              element={
                <PostDetail 
                  posts={posts} 
                  onDeletePost={handleDeletePost} 
                />
              } 
            />
            <Route 
              path="/posts/edit/:id" 
              element={
                <Postform 
                  posts={posts}
                  onAddPost={handleAddPost}
                  onUpdatePost={handleUpdatePost}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const initialPosts: Post[] = [
  {
    id: 1,
    title: 'React.js - Thư viện JavaScript phổ biến nhất hiện nay',
    author: 'Nguyễn Văn A',
    thumbnail: 'https://via.placeholder.com/600x400/007ACC/FFFFFF?text=React+JS',
    content: 'React.js là một thư viện JavaScript được phát triển bởi Facebook, giúp xây dựng giao diện người dùng một cách hiệu quả. Với component-based architecture, React cho phép tái sử dụng code và quản lý state dễ dàng. Virtual DOM giúp tối ưu hiệu suất ứng dụng. React đã trở thành lựa chọn hàng đầu cho các nhà phát triển frontend trên toàn thế giới.',
    category: 'Công nghệ',
    date: '2023-10-15'
  },
  {
    id: 2,
    title: 'Khám phá vẻ đẹp của Hạ Long - Di sản thiên nhiên thế giới',
    author: 'Trần Thị B',
    thumbnail: 'https://via.placeholder.com/600x400/4CAF50/FFFFFF?text=Ha+Long+Bay',
    content: 'Vịnh Hạ Long là một trong những điểm đến du lịch nổi tiếng nhất Việt Nam, được UNESCO công nhận là Di sản thiên nhiên thế giới. Với hàng nghìn hòn đảo đá vôi kỳ vĩ, hang động huyền bí và làn nước xanh ngọc, Hạ Long mang đến trải nghiệm khó quên cho du khách. Mỗi mùa trong năm, Hạ Long lại khoác lên mình một vẻ đẹp riêng biệt, từ sương mù mùa xuân đến nắng vàng mùa hè.',
    category: 'Du lịch',
    date: '2023-10-10'
  },
  {
    id: 3,
    title: 'Bí quyết pha cà phê phin ngon đúng điệu Việt Nam',
    author: 'Lê Văn C',
    thumbnail: 'https://via.placeholder.com/600x400/795548/FFFFFF?text=Vietnamese+Coffee',
    content: 'Cà phê phin là thức uống truyền thống không thể thiếu trong văn hóa ẩm thực Việt Nam. Để có một ly cà phê ngon, cần chú ý từ khâu chọn hạt, xay đúng độ mịn, đến kỹ thuật pha chế. Nhiệt độ nước và thời gian rót cũng là yếu tố quyết định hương vị đậm đà đặc trưng. Cà phê Việt Nam với hương vị độc đáo đã chinh phục được nhiều thực khách quốc tế.',
    category: 'Ẩm thực',
    date: '2023-10-05'
  },
  {
    id: 4,
    title: 'Cách quản lý thời gian hiệu quả cho người bận rộn',
    author: 'Phạm Thị D',
    thumbnail: 'https://via.placeholder.com/600x400/FF9800/FFFFFF?text=Time+Management',
    content: 'Trong cuộc sống hiện đại, quản lý thời gian hiệu quả là kỹ năng quan trọng giúp cân bằng công việc và cuộc sống. Áp dụng các phương pháp như Pomodoro, Eisenhower Matrix hay Time Blocking có thể giúp bạn tối ưu hóa năng suất làm việc và giảm căng thẳng. Việc lập kế hoạch hàng ngày, tuần và tháng sẽ giúp bạn kiểm soát tốt hơn thời gian của mình.',
    category: 'Đời sống',
    date: '2023-09-28'
  },
  {
    id: 5,
    title: 'Xu hướng công nghệ sẽ thống trị năm 2024',
    author: 'Hoàng Văn E',
    thumbnail: 'https://via.placeholder.com/600x400/9C27B0/FFFFFF?text=Tech+Trends+2024',
    content: 'Năm 2024 hứa hẹn mang đến nhiều đột phá công nghệ với sự phát triển mạnh mẽ của AI, IoT và điện toán đám mây. Trí tuệ nhân tạo sẽ tiếp tục thâm nhập sâu vào mọi lĩnh vực, từ y tế, giáo dục đến sản xuất. Các công nghệ như Metaverse, Web3 và blockchain cũng sẽ có những bước tiến đáng kể, thay đổi cách chúng ta làm việc và tương tác trong môi trường số.',
    category: 'Công nghệ',
    date: '2023-09-20'
  }, 
{
  id: 6,
  title: 'Top 5 framework JavaScript phổ biến nhất năm 2024',
  author: 'Trần Minh Tú',
  thumbnail: 'https://via.placeholder.com/600x400/2196F3/FFFFFF?text=JavaScript+Frameworks',
  content: 'JavaScript tiếp tục thống trị thế giới web development với các framework mạnh mẽ. React.js vẫn giữ vị trí số 1 nhờ cộng đồng lớn và tính linh hoạt. Vue.js với learning curve thấp phù hợp cho người mới bắt đầu. Angular cung cấp giải pháp enterprise hoàn chỉnh. Svelte mang đến cách tiếp cận mới với compiled framework. Next.js và Nuxt.js là lựa chọn hàng đầu cho server-side rendering.',
  category: 'Công nghệ',
  date: '2024-01-15'
},
{
  id: 7,
  title: 'Ẩm thực đường phố Hà Nội - Nét văn hóa đặc sắc',
  author: 'Nguyễn Thị Hương',
  thumbnail: 'https://via.placeholder.com/600x400/FF5722/FFFFFF?text=Street+Food',
  content: 'Hà Nội không chỉ nổi tiếng với các di tích lịch sử mà còn thu hút du khách bởi nền ẩm thực đường phố phong phú. Phở là món ăn không thể bỏ qua với hương vị đậm đà. Bún chả với thịt nướng thơm lừng. Bánh mì pate kết hợp hài hòa giữa ẩm thực Pháp và Việt. Chả cá Lã Vọng là đặc sản riêng có của Thủ đô. Cà phê trứng với vị ngọt ngào độc đáo.',
  category: 'Ẩm thực',
  date: '2024-01-10'
},
{
  id: 8,
  title: 'Phượt Tây Bắc - Hành trình khám phá vùng cao',
  author: 'Lê Văn Nam',
  thumbnail: 'https://via.placeholder.com/600x400/4CAF50/FFFFFF?text=Tay+Bac+Travel',
  content: 'Tây Bắc Việt Nam là điểm đến mơ ước của những người yêu thiên nhiên và khám phá. Sapa với ruộng bậc thang và đỉnh Fansipan. Mộc Châu với đồi chè xanh mướt và hoa cải trắng. Điện Biên với di tích lịch sử và văn hóa các dân tộc. Hòa Bình với hồ sông Đà và văn hóa Mường. Mỗi mùa Tây Bắc lại khoác lên mình vẻ đẹp riêng, từ mùa nước đổ đến mùa lúa chín vàng.',
  category: 'Du lịch',
  date: '2024-01-05'
},
{
  id: 9,
  title: 'Blockchain và ứng dụng thực tế trong đời sống',
  author: 'Vũ Đức Mạnh',
  thumbnail: 'https://via.placeholder.com/600x400/9C27B0/FFFFFF?text=Blockchain+Tech',
  content: 'Blockchain không chỉ là công nghệ đứng sau Bitcoin mà còn có nhiều ứng dụng thực tế quan trọng. Trong lĩnh vực tài chính, blockchain giúp minh bạch giao dịch. Quản lý chuỗi cung ứng được cải thiện với khả năng truy xuất nguồn gốc. Bỏ phiếu điện tử trở nên an toàn và minh bạch hơn. Quản lý danh tính số giúp bảo vệ thông tin cá nhân. Smart contract tự động hóa các thỏa thuận mà không cần trung gian.',
  category: 'Công nghệ',
  date: '2023-12-28'
},
{
  id: 10,
  title: 'Bí quyết sống xanh và bảo vệ môi trường',
  author: 'Hoàng Thị Lan',
  thumbnail: 'https://via.placeholder.com/600x400/009688/FFFFFF?text=Green+Living',
  content: 'Sống xanh không chỉ là xu hướng mà còn là trách nhiệm với môi trường. Giảm thiểu rác thải nhựa bằng cách sử dụng túi vải và đồ dùng tái sử dụng. Tiết kiệm năng lượng thông qua việc tắt thiết bị khi không sử dụng. Ưu tiên sản phẩm địa phương để giảm khí thải vận chuyển. Trồng cây xanh tại nhà và tham gia các hoạt động môi trường. Mỗi hành động nhỏ đều góp phần bảo vệ hành tinh của chúng ta.',
  category: 'Đời sống',
  date: '2023-12-20'
},
{
  id: 11,
  title: 'Nghệ thuật pha chế cocktail cho người mới bắt đầu',
  author: 'Phan Quốc Bảo',
  thumbnail: 'https://via.placeholder.com/600x400/E91E63/FFFFFF?text=Cocktail+Art',
  content: 'Pha chế cocktail là nghệ thuật kết hợp các nguyên liệu tạo nên thức uống hấp dẫn. Bắt đầu với các dụng cụ cơ bản: shaker, jigger, bar spoon. Hiểu về các loại rượu nền: vodka, gin, rum, tequila. Cân bằng hương vị giữa ngọt, chua, đắng và cồn. Kỹ thuật shaking cho cocktail có thành phần trái cây. Stirring phù hợp với cocktail chỉ sử dụng rượu. Thực hành với các công thức cổ điển như Mojito, Margarita, Martini.',
  category: 'Ẩm thực',
  date: '2023-12-15'
},
{
  id: 12,
  title: 'Du lịch biển đảo Việt Nam - Thiên đường nhiệt đới',
  author: 'Đặng Hải Yến',
  thumbnail: 'https://via.placeholder.com/600x400/00BCD4/FFFFFF?text=Vietnam+Islands',
  content: 'Việt Nam sở hữu đường bờ biển dài với nhiều đảo và quần đảo tuyệt đẹp. Phú Quốc với bãi biển trong xanh và rừng nguyên sinh. Côn Đảo hoang sơ và giàu lịch sử. Lý Sơn với cảnh quan núi lửa độc đáo. Cát Bà là điểm đến lý tưởng cho du thuyền và leo núi. Nam Du và Hòn Tre với vẻ đẹp hoang sơ ít người biết đến. Mỗi hòn đảo đều mang nét quyến rũ riêng, hứa hẹn kỳ nghỉ đáng nhớ.',
  category: 'Du lịch',
  date: '2023-12-10'
},
{
  id: 13,
  title: 'Trí tuệ nhân tạo trong y tế - Tương lai của chẩn đoán',
  author: 'Bùi Thị Kim Ngân',
  thumbnail: 'https://via.placeholder.com/600x400/3F51B5/FFFFFF?text=AI+in+Healthcare',
  content: 'AI đang cách mạng hóa ngành y tế với khả năng chẩn đoán chính xác và nhanh chóng. Phân tích hình ảnh y tế giúp phát hiện sớm ung thư. Dự đoán dịch bệnh dựa trên dữ liệu lớn. Hỗ trợ phẫu thuật với robot chính xác cao. Phát triển thuốc mới thông qua mô phỏng phân tử. Cá nhân hóa điều trị dựa trên dữ liệu gen. AI không thay thế bác sĩ mà trở thành trợ thủ đắc lực, nâng cao chất lượng chăm sóc sức khỏe.',
  category: 'Công nghệ',
  date: '2023-12-05'
},
{
  id: 14,
  title: 'Thiền định cho người mới - Bí quyết giảm stress',
  author: 'Ngô Thanh Tùng',
  thumbnail: 'https://via.placeholder.com/600x400/607D8B/FFFFFF?text=Meditation+Guide',
  content: 'Thiền định là phương pháp hiệu quả để giảm căng thẳng và cải thiện sức khỏe tinh thần. Bắt đầu với 5-10 phút mỗi ngày. Tìm không gian yên tĩnh, thoải mái. Tập trung vào hơi thở, quan sát mà không phán xét. Sử dụng ứng dụng hướng dẫn nếu cần. Kết hợp với yoga để tăng hiệu quả. Kiên nhẫn với bản thân, không kỳ vọng quá cao. Chỉ sau vài tuần, bạn sẽ nhận thấy sự cải thiện rõ rệt về tâm trạng và khả năng tập trung.',
  category: 'Đời sống',
  date: '2023-11-28'
},
{
  id: 15,
  title: 'Ẩm thực miền Tây - Hương vị sông nước đặc trưng',
  author: 'Mai Văn Hùng',
  thumbnail: 'https://via.placeholder.com/600x400/8BC34A/FFFFFF?text=Mekong+Delta+Food',
  content: 'Miền Tây Nam Bộ với hệ thống sông ngòi chằng chịt tạo nên nền ẩm thực độc đáo. Cá lóc nướng trui với vị đậm đà khó quên. Lẩu mắm với hương vị đặc trưng của vùng sông nước. Bánh xèo miền Tây với kích thước lớn và nhân phong phú. Chuột đồng nướng - đặc sản dân dã. Các loại trái cây nhiệt đới phong phú: sầu riêng, chôm chôm, măng cụt. Ẩm thực miền Tây phản ánh rõ nét văn hóa và lối sống của người dân vùng đồng bằng.',
  category: 'Ẩm thực',
  date: '2023-11-20'
}
];



export default App;