import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const services = [
  {
    id: 'dich-vu-dien',
    title: 'Sửa Điện Nước',
    description: 'Sửa chữa, lắp đặt điện nước, máy bơm, chống rò rỉ nhanh chóng.',
    color: '#F26430'
  },
  {
    id: 'dich-vu-dieu-hoa',
    title: 'Điều Hòa & Thông Gió',
    description: 'Vệ sinh, bảo dưỡng, sửa chữa hệ thống điều hòa và thông gió.',
    color: '#0D3B66'
  },
  {
    id: 'dich-vu-son',
    title: 'Sơn & Hoàn Thiện',
    description: 'Sơn sửa nhà cửa, xử lý ẩm mốc và trang trí nội thất.',
    color: '#F6AE2D'
  },
  {
    id: 'dich-vu-noi-that',
    title: 'Nội Thất & Lắp Đặt',
    description: 'Lắp đặt tủ bếp, nội thất thông minh và thiết kế tối ưu không gian.',
    color: '#3D5A80'
  }
];

const artisans = [
  {
    id: 'art-1',
    name: 'Nguyễn Văn Minh',
    serviceId: 'dich-vu-dien',
    rating: 4.9,
    jobsDone: 320,
    district: 'Quận 1'
  },
  {
    id: 'art-2',
    name: 'Trần Anh Dũng',
    serviceId: 'dich-vu-dieu-hoa',
    rating: 4.8,
    jobsDone: 280,
    district: 'Quận 3'
  },
  {
    id: 'art-3',
    name: 'Phạm Hoài Nam',
    serviceId: 'dich-vu-son',
    rating: 4.7,
    jobsDone: 190,
    district: 'Quận 7'
  },
  {
    id: 'art-4',
    name: 'Lê Quốc Khánh',
    serviceId: 'dich-vu-noi-that',
    rating: 4.95,
    jobsDone: 410,
    district: 'Thủ Đức'
  }
];

const reviews = [
  {
    id: 'rv-1',
    name: 'Chị Hồng',
    district: 'Quận 5',
    comment:
      'Ứng dụng đặt thợ tiện lợi, kỹ thuật viên đến rất nhanh và làm việc chuyên nghiệp. Tôi hoàn toàn yên tâm. '
  },
  {
    id: 'rv-2',
    name: 'Anh Phong',
    district: 'Quận Bình Thạnh',
    comment:
      'Giá cả rõ ràng, có thể theo dõi tiến độ từng bước. Tôi đã giới thiệu Gọi Thợ cho bạn bè và đồng nghiệp.'
  }
];

const steps = [
  'Chọn dịch vụ phù hợp nhu cầu của bạn',
  'Nhập thông tin liên hệ và thời gian mong muốn',
  'Xác nhận đơn, thợ chuyên nghiệp sẽ liên hệ ngay'
];

export default function App() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [district, setDistrict] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [note, setNote] = useState('');
  const [summary, setSummary] = useState(null);

  const matchingArtisans = useMemo(() => {
    return artisans.filter((artisan) => artisan.serviceId === selectedService?.id);
  }, [selectedService]);

  const handleSelectService = (service) => {
    setSelectedService(service);
    setSummary(null);
  };

  const handleSubmit = () => {
    if (!selectedService || !district || !preferredTime) {
      setSummary({
        title: 'Vui lòng điền đủ thông tin',
        message: 'Bạn cần chọn dịch vụ, khu vực và thời gian mong muốn trước khi gửi yêu cầu.'
      });
      return;
    }

    const artisan = matchingArtisans[0];
    setSummary({
      title: 'Yêu cầu đã được tạo!',
      message: `Dịch vụ ${selectedService.title.toLowerCase()} tại ${district}. Thợ ${artisan?.name ?? 'phù hợp'} sẽ liên hệ trước ${preferredTime}.` +
        (note ? ` Ghi chú của bạn: ${note}.` : '')
    });

    setDistrict('');
    setPreferredTime('');
    setNote('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic">
        <View style={styles.hero}>
          <Text style={styles.badge}>Gọi Thợ 24/7</Text>
          <Text style={styles.heroTitle}>Đặt thợ chuyên nghiệp nhanh chóng</Text>
          <Text style={styles.heroSubtitle}>
            Ứng dụng kết nối bạn với đội ngũ kỹ thuật viên uy tín, hỗ trợ điện nước, điều hòa, sửa chữa nội thất chỉ trong vài phút.
          </Text>
          <TouchableOpacity style={styles.ctaButton} onPress={handleSubmit}>
            <Text style={styles.ctaText}>Đặt lịch ngay</Text>
          </TouchableOpacity>
        </View>

        <SectionTitle title="Dịch vụ nổi bật" subtitle="Lựa chọn dịch vụ phù hợp với nhu cầu của bạn" />
        <View style={styles.serviceGrid}>
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceCard,
                { borderColor: service.color },
                selectedService?.id === service.id && styles.serviceCardActive
              ]}
              onPress={() => handleSelectService(service)}
              activeOpacity={0.9}
            >
              <Text style={[styles.serviceTitle, { color: service.color }]}>{service.title}</Text>
              <Text style={styles.serviceDescription}>{service.description}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <SectionTitle title="Thợ sẵn sàng" subtitle="Chúng tôi đã sẵn sàng hỗ trợ bạn" />
        <FlatList
          data={matchingArtisans}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.artisanList}
          renderItem={({ item }) => (
            <View style={styles.artisanCard}>
              <Text style={styles.artisanName}>{item.name}</Text>
              <Text style={styles.artisanInfo}>⭐ {item.rating.toFixed(2)} • {item.jobsDone}+ việc</Text>
              <Text style={styles.artisanInfo}>{item.district}</Text>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Chuyên {selectedService?.title}</Text>
              </View>
            </View>
          )}
        />

        <SectionTitle title="Quy trình đặt thợ" subtitle="3 bước đơn giản để hoàn tất yêu cầu" />
        <View style={styles.stepContainer}>
          {steps.map((step, index) => (
            <View key={step} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <SectionTitle title="Đánh giá khách hàng" subtitle="Người dùng nói gì về Gọi Thợ" />
        <View style={styles.reviewContainer}>
          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <Text style={styles.reviewQuote}>“{review.comment}”</Text>
              <Text style={styles.reviewAuthor}>{review.name} • {review.district}</Text>
            </View>
          ))}
        </View>

        <SectionTitle title="Đặt lịch ngay" subtitle="Nhập thông tin để đội ngũ hỗ trợ bạn" />
        <View style={styles.form}>
          <Text style={styles.formLabel}>Khu vực</Text>
          <TextInput
            placeholder="Ví dụ: Quận 1, TP.HCM"
            value={district}
            onChangeText={setDistrict}
            style={styles.input}
            placeholderTextColor="#8390A1"
          />

          <Text style={styles.formLabel}>Thời gian mong muốn</Text>
          <TextInput
            placeholder="Ví dụ: 14:00  -  25/05/2024"
            value={preferredTime}
            onChangeText={setPreferredTime}
            style={styles.input}
            placeholderTextColor="#8390A1"
          />

          <Text style={styles.formLabel}>Ghi chú thêm</Text>
          <TextInput
            placeholder="Mô tả sự cố, lưu ý cho thợ..."
            value={note}
            onChangeText={setNote}
            style={[styles.input, styles.textarea]}
            multiline
            numberOfLines={4}
            placeholderTextColor="#8390A1"
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.9}>
            <Text style={styles.submitText}>Gửi yêu cầu</Text>
          </TouchableOpacity>

          {summary && (
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>{summary.title}</Text>
              <Text style={styles.summaryMessage}>{summary.message}</Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Gọi Thợ - Đồng hành mọi lúc</Text>
          <Text style={styles.footerText}>
            Đội ngũ thợ được xác minh lý lịch, bảo hiểm công việc và quy trình minh bạch. Liên hệ hotline 1900 8888 khi bạn cần hỗ trợ thêm.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const SectionTitle = ({ title, subtitle }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.sectionSubtitle}>{subtitle}</Text>
  </View>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0D1B2A'
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC'
  },
  hero: {
    backgroundColor: '#0D3B66',
    paddingVertical: 48,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F6AE2D',
    color: '#0D1B2A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  heroTitle: {
    marginTop: 24,
    fontSize: 30,
    color: '#fff',
    fontWeight: '800',
    lineHeight: 36
  },
  heroSubtitle: {
    marginTop: 12,
    color: '#DCE2F0',
    fontSize: 16,
    lineHeight: 24
  },
  ctaButton: {
    marginTop: 28,
    backgroundColor: '#F26430',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center'
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700'
  },
  sectionHeader: {
    paddingHorizontal: 24,
    paddingTop: 32
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0D1B2A'
  },
  sectionSubtitle: {
    marginTop: 6,
    color: '#51627A',
    fontSize: 15,
    lineHeight: 22
  },
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12
  },
  serviceCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 3
  },
  serviceCardActive: {
    borderColor: '#F26430',
    shadowOpacity: 0.16,
    elevation: 5
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '700'
  },
  serviceDescription: {
    marginTop: 8,
    color: '#51627A',
    fontSize: 13,
    lineHeight: 19
  },
  artisanList: {
    paddingHorizontal: 24,
    paddingVertical: 20
  },
  artisanCard: {
    width: 220,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginRight: 16,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 3
  },
  artisanName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0D1B2A'
  },
  artisanInfo: {
    marginTop: 6,
    color: '#51627A',
    fontSize: 13
  },
  tag: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#E6F4F1',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12
  },
  tagText: {
    fontSize: 12,
    color: '#0D3B66',
    fontWeight: '600'
  },
  stepContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2
  },
  stepNumber: {
    backgroundColor: '#0D3B66',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: '700'
  },
  stepText: {
    flex: 1,
    color: '#1F2933',
    fontSize: 15,
    lineHeight: 22
  },
  reviewContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20
  },
  reviewCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  reviewQuote: {
    color: '#1F2933',
    fontSize: 15,
    lineHeight: 22
  },
  reviewAuthor: {
    marginTop: 12,
    color: '#0D3B66',
    fontWeight: '700'
  },
  form: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 3
  },
  formLabel: {
    fontSize: 14,
    color: '#51627A',
    marginTop: 12,
    marginBottom: 6,
    fontWeight: '600'
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D8E8',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#0D1B2A'
  },
  textarea: {
    minHeight: 96,
    textAlignVertical: 'top'
  },
  submitButton: {
    marginTop: 24,
    backgroundColor: '#F26430',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center'
  },
  submitText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16
  },
  summaryCard: {
    marginTop: 24,
    backgroundColor: '#0D3B66',
    borderRadius: 16,
    padding: 18
  },
  summaryTitle: {
    color: '#F6AE2D',
    fontSize: 16,
    fontWeight: '700'
  },
  summaryMessage: {
    marginTop: 8,
    color: '#E6EDF7',
    lineHeight: 20
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    alignItems: 'center'
  },
  footerTitle: {
    color: '#0D1B2A',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center'
  },
  footerText: {
    marginTop: 8,
    color: '#51627A',
    textAlign: 'center',
    lineHeight: 22
  }
});
